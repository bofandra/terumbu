import { randomUUID } from "node:crypto";
import { expect, test } from "@playwright/test";
import postgres from "postgres";

import { bookExpeditionAction, bookMidtransExpeditionAction, createDonationAction } from "../../src/lib/checkout-actions";
import { decideTravelBookingChange, requestTravelBookingChange } from "../../src/lib/expedition-journeys";
import { createMidtransDonationAction } from "../../src/lib/midtrans-donation-actions";
import { ExternalPaymentError, recordExternalPayment } from "../../src/lib/external-payment-records";
import { applyVerifiedMidtransStatus } from "../../src/lib/midtrans-settlement";
import { loginAs, rolePassword } from "./support";

test.describe("@whatsapp WhatsApp operations", () => {
  test.describe.configure({ timeout: 120_000 });
  test.skip(process.env.TERUMBU_OPERATING_MODE === "legacy", "WhatsApp operating mode only.");

  test("public routes use the reference layouts and official contact", async ({ page }) => {
    for (const locale of ["id", "en"]) {
      for (const [path, selector] of [
        ["", ".pg-home"], ["/expeditions", ".pg-list"],
        ["/expeditions/raja-ampat-coral-restoration", ".pg-detail"], ["/impact-map", ".pg-impact"]
      ]) {
        await page.goto(`/${locale}${path}`);
        await expect(page.locator(selector)).toBeVisible();
        await expect(page.locator("html")).toHaveAttribute("lang", locale);
        await expect(page.locator('link[rel="alternate"][hreflang="id"]')).toHaveCount(1);
        const footer = page.getByRole("contentinfo");
        await expect(footer.getByRole("navigation")).toHaveCount(2);
        await expect(footer.getByText(/© \d{4} Terumbu Lestari Nusantara/)).toBeVisible();
      }
    }
    await page.goto("/checkout/expedition?expedition=raja-ampat-coral-restoration&participants=2");
    const contact = page.locator('a[href^="https://wa.me/6281284505927?text="]');
    await expect(contact).toBeVisible();
    expect(decodeURIComponent(await contact.getAttribute("href") ?? "")).toMatch(/2 (travelers|peserta)/);
    await expect(page.locator('form input[type="file"]')).toHaveCount(0);
    await page.goto("/checkout/donation?intent=coral&campaign=restore-raja-ampat-reefs");
    await expect(contact).toBeVisible();
    await expect(page.locator('form input[type="file"]')).toHaveCount(0);
    const sql = postgres(process.env.DATABASE_URL!, { max: 1 });
    const slug = `donations-wa-${randomUUID()}`;
    try {
      await sql`insert into campaigns (organization_id, title, slug, summary, category, region, goal_amount, impact_unit, impact_target, currency, status, published_at, ends_at)
        select organization_id, 'WhatsApp campaign', ${slug}, 'QA', 'coral', 'Indonesia', 1000, 'corals', 10, 'USD', 'published', now(), now() + interval '30 days'
        from campaigns where slug = 'restore-raja-ampat-reefs'`;
      await page.goto(`/campaigns/${slug}`);
      const messages = (await contact.evaluateAll((links) => links.map((link) => new URL(link.getAttribute("href")!).searchParams.get("text")))).join("\n");
      expect(messages).toMatch(/make a donation|ingin berdonasi/);
      expect(messages).toMatch(/adoption programme|program adopsi/);
    } finally {
      await sql`delete from campaigns where slug = ${slug}`;
      await sql.end();
    }
  });

  test("old checkout server actions redirect before processing a payment", async () => {
    for (const action of [createDonationAction, createMidtransDonationAction, bookExpeditionAction, bookMidtransExpeditionAction]) {
      await expect(action(new FormData())).rejects.toThrow("NEXT_REDIRECT");
    }
  });

  test("partner lands at the traveler dashboard and cannot open the admin workspace", async ({ page }) => {
    await page.goto("/login");
    await page.locator('input[name="email"]').fill("partner.demo@terumbu.eco");
    await page.locator('input[name="password"]').fill(rolePassword);
    await page.locator('form').filter({ has: page.locator('input[name="password"]') }).locator('button[type="submit"]').click();
    await expect(page).toHaveURL(/\/dashboard(?:\?|$)/);
    await page.goto("/partner/expeditions");
    await expect(page).toHaveURL(/\/forbidden/);
  });

  test("admin can access conservation editing and external payment forms", async ({ page }) => {
    await page.goto("/login");
    await page.locator('input[name="email"]').fill("admin.demo@terumbu.eco");
    await page.locator('input[name="password"]').fill(rolePassword);
    await page.locator('form').filter({ has: page.locator('input[name="password"]') }).locator('button[type="submit"]').click();
    await expect(page).toHaveURL(/\/admin(?:\?|$)/, { timeout: 45_000 });
    await expect(page.getByRole("navigation", { name: "Admin sections" }).getByRole("link", { name: "Conservation", exact: true })).toBeVisible();
    await expect(page.getByRole("link", { name: "Payment setup", exact: true })).toHaveCount(0);
    await page.goto("/admin/conservation/expeditions/new");
    await expect(page.locator('input[name="title"]')).toBeVisible();
    await page.goto("/admin/payments/external?kind=expedition");
    await expect(page.getByRole("heading", { name: "Pembayaran eksternal" })).toBeVisible();
    await expect(page.locator('select[name="departureId"]')).toBeVisible();
    await expect(page.getByRole("heading", { name: "Antrean transaksi lama" })).toBeVisible();
  });

  test("corporate finance starts payment via WhatsApp and keeps access to reports", async ({ page }) => {
    await loginAs(page, "corporate.demo@terumbu.eco", "/corporate/donations");
    const contact = page.locator('a[href^="https://wa.me/6281284505927?text="]');
    await expect(contact).toBeVisible();
    expect(decodeURIComponent(await contact.getAttribute("href") ?? "")).toMatch(/corporate conservation funding|pendanaan konservasi/);
    await page.goto("/corporate/reports");
    await expect(page).toHaveURL(/\/corporate\/reports/);
  });

  test("external receipts reserve seats, record adjustments, accumulate corporate funds and reconcile old payments", async ({ browser, page }) => {
    const sql = postgres(process.env.DATABASE_URL!, { max: 2 });
    const tag = randomUUID();
    const [{ id: adminId }] = await sql`select id from users where email = 'admin.demo@terumbu.eco'`;
    const [{ id: travelerId, email: travelerEmail }] = await sql`select id, email from users where email = 'user.demo@terumbu.eco'`;
    const [{ id: tripId, currency }] = await sql`select id, currency from expeditions where slug = 'raja-ampat-coral-restoration'`;
    const [{ id: campaignId }] = await sql`select id from campaigns where slug = 'restore-raja-ampat-reefs'`;
    const [{ id: programId, currency: programCurrency }] = await sql`select id, currency from corporate_programs limit 1`;
    const [{ id: departureId }] = await sql`
      insert into expedition_departures (expedition_id, starts_at, ends_at, capacity, seats_booked, status)
      values (${tripId}, now() + interval '231 days', now() + interval '232 days', 1, 0, 'open') returning id`;
    const [{ id: replacementId }] = await sql`
      insert into expedition_departures (expedition_id, starts_at, ends_at, capacity, seats_booked, status)
      values (${tripId}, now() + interval '238 days', now() + interval '239 days', 2, 0, 'open') returning id`;
    const [{ id: spareCampaign }] = await sql`
      insert into campaigns (organization_id, title, slug, summary, category, region, goal_amount, impact_unit, impact_target, currency, status)
      select organization_id, 'WhatsApp test', ${`wa-${tag}`}, 'QA', 'coral', 'Indonesia', 1000, 'corals', 10, ${programCurrency}, 'draft'
      from campaigns where id = ${campaignId} returning id`;
    const [{ id: legacyCampaign }] = await sql`
      insert into campaigns (organization_id, title, slug, summary, category, region, goal_amount, impact_unit, impact_target, currency, status)
      select organization_id, 'Legacy reconciliation test', ${`legacy-${tag}`}, 'QA', 'coral', 'Indonesia', 1000000, 'corals', 10, 'IDR', 'draft'
      from campaigns where id = ${campaignId} returning id`;
    const [{ id: legacyDonation }] = await sql`
      insert into donations (campaign_id, amount, currency, status) values (${legacyCampaign}, 100000, 'IDR', 'pending') returning id`;
    await sql`insert into payment_transactions (donation_id, provider, provider_reference, status)
      values (${legacyDonation}, 'midtrans', ${tag}, 'pending')`;

    const input = {
      amount: "10.00", receivedAt: new Date(), contactName: "WA test", contactEmail: travelerEmail,
      participants: ["Traveler"], countsTowardGoal: false
    };
    try {
      const tripPayment = { ...input, kind: "expedition" as const, targetId: departureId, currency };
      const race = await Promise.allSettled([1, 2].map(index => recordExternalPayment({ ...tripPayment, reference: `${tag}-seat-${index}` }, adminId)));
      const completed = race.filter(item => item.status === "fulfilled");
      expect(completed).toHaveLength(1);
      expect(race.find(item => item.status === "rejected")).toMatchObject({ reason: { message: "EXPEDITION_CAPACITY_UNAVAILABLE" } });
      const [{ seats_booked }] = await sql`select seats_booked from expedition_departures where id = ${departureId}`;
      expect(seats_booked).toBe(1);

      const bookingId = completed[0].value.bookingId!;
      const traveler = { id: travelerId, roles: ["user"] };
      const changeForm = new FormData();
      changeForm.set("departureId", replacementId);
      changeForm.set("participantsCount", "2");
      changeForm.set("participantNames", "Traveler\nSecond traveler");
      changeForm.set("reason", "Adding one traveler and moving our date.");
      await requestTravelBookingChange(bookingId, changeForm, traveler);
      const [{ id: changeId }] = await sql`select id from expedition_booking_changes where booking_id = ${bookingId}`;
      await decideTravelBookingChange(bookingId, changeId, "accept-quote", "", "", traveler);
      const bookingPath = `/expedition-bookings/${bookingId}`;
      const travelerPage = await browser.newPage();
      try {
        await loginAs(travelerPage, travelerEmail, bookingPath);
        const adjustmentLink = travelerPage.getByRole("link", { name: /Arrange payment on WhatsApp|Atur pembayaran via WhatsApp/ });
        await expect(adjustmentLink).toHaveAttribute("href", /https:\/\/wa\.me\/6281284505927.*TRB-EXP-.*2%20(travelers|peserta)/);
      } finally {
        await travelerPage.close();
      }
      await loginAs(page, "admin.demo@terumbu.eco", bookingPath);
      const adjustment = page.locator("form").filter({ has: page.locator('input[name="paymentDate"]') });
      const paymentDate = new Date().toLocaleDateString("sv-SE", { timeZone: "Asia/Jakarta" });
      const adjustmentReference = `${tag}-adjust`;
      await adjustment.locator('input[name="reference"]').fill(adjustmentReference);
      await adjustment.locator('input[name="paymentDate"]').fill(paymentDate);
      await adjustment.getByRole("button").click();
      await expect(page).toHaveURL(/saved=1/);
      const [adjustmentEntry] = await sql`select amount, metadata from payment_operations where provider_reference = ${adjustmentReference}`;
      expect(Number(adjustmentEntry.amount)).toBe(10);
      expect(adjustmentEntry.metadata.receivedAt).toBe(new Date(`${paymentDate}T00:00:00+07:00`).toISOString());

      const corporate = { ...input, kind: "corporate" as const, targetId: programId, corporateCampaignId: spareCampaign, currency: programCurrency };
      await recordExternalPayment({ ...corporate, reference: `${tag}-corp-1` }, adminId);
      await recordExternalPayment({ ...corporate, reference: `${tag}-corp-2` }, adminId);
      await expect(recordExternalPayment({ ...corporate, reference: `${tag}-corp-1` }, adminId)).rejects.toThrow(ExternalPaymentError);
      const [{ amount }] = await sql`select amount from corporate_contributions where campaign_id = ${spareCampaign}`;
      expect(Number(amount)).toBe(20);

      const notice = { order_id: tag, gross_amount: "100000.00", currency: "IDR", transaction_status: "settlement" };
      await applyVerifiedMidtransStatus(tag, notice);
      await applyVerifiedMidtransStatus(tag, notice);
      const [{ status }] = await sql`select status from donations where id = ${legacyDonation}`;
      expect(status).toBe("pending");
      const queue = await sql`select id from payment_operations where donation_id = ${legacyDonation} and operation_type = 'legacy_provider_notice'`;
      expect(queue).toHaveLength(1);

      await page.goto("/admin/payments/external");
      const reconciliation = page.locator("form").filter({ hasText: tag });
      await expect(reconciliation.getByText(/Status provider: paid/)).toBeVisible();
      await reconciliation.locator('input[name="note"]').fill(`Provider confirmed ${tag}`);
      await reconciliation.getByRole("button", { name: "Simpan hasil rekonsiliasi" }).click();
      await expect(page.getByRole("status").filter({ hasText: "Pembayaran disimpan." })).toBeVisible();
      const [settled] = await sql`select status from donations where id = ${legacyDonation}`;
      expect(settled.status).toBe("paid");
    } finally {
      await sql`delete from payment_operations where provider_reference like ${tag + "%"} or donation_id = ${legacyDonation} or booking_id in (select id from expedition_bookings where departure_id = ${departureId})`;
      await sql`delete from expedition_booking_payments where booking_id in (select id from expedition_bookings where departure_id = ${departureId})`;
      await sql`delete from expedition_bookings where departure_id = ${departureId}`;
      await sql`delete from expedition_departures where id in (${departureId}, ${replacementId})`;
      await sql`delete from corporate_project_portfolio where campaign_id = ${spareCampaign}`;
      await sql`delete from corporate_contributions where campaign_id = ${spareCampaign}`;
      await sql`delete from payment_transactions where donation_id = ${legacyDonation}`;
      await sql`delete from donation_receipts where donation_id = ${legacyDonation}`;
      await sql`delete from sponsored_ecosystems where campaign_id = ${legacyCampaign}`;
      await sql`delete from donations where id = ${legacyDonation}`;
      await sql`delete from campaigns where id in (${spareCampaign}, ${legacyCampaign})`;
      await sql.end();
    }
  });
});
