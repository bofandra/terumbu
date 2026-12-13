import { expect, test } from "@playwright/test";
import { loginAs } from "./support";

test.describe("@whatsapp Website design", () => {
  test.skip(process.env.TERUMBU_OPERATING_MODE === "legacy", "Reference design only");

  test("mobile search, activity gallery and pagination", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/id");
    await expect(page.locator("h1")).toContainText("Jelajahi alamnya.");
    await page.locator("#more").click();
    await expect(page.locator("#ret")).toBeVisible();
    await page.locator(".gk .fgbtn").click();
    await expect(page.locator("dialog[open]")).toBeVisible();
    await page.keyboard.press("ArrowRight");
    await page.keyboard.press("Escape");
    await expect(page.locator("dialog[open]")).toHaveCount(0);
    await page.locator("#search button[type=submit]").click();
    await expect(page).toHaveURL(/\/id\/expeditions/);
    await page.locator(".mbar button").click();
    await page.locator("#fq").fill("Raja Ampat");
    await page.locator(".fsheet-actions button[type=submit]").click();
    await expect(page).toHaveURL(/q=Raja\+Ampat/);
    await expect(page.locator("#grid")).toContainText("Raja Ampat");
    await page.goto("/campaigns");
    await expect(page.locator("#grid article")).toHaveCount(2);
    await page.locator(".pager button").nth(1).click();
    await expect(page.locator("#grid article")).toHaveCount(1);
  });

  test("admin can preview bilingual website copy and see the archive", async ({ page }) => {
    await loginAs(page, "admin.demo@terumbu.eco", "/admin/website-content");
    await expect(page.locator('textarea[name="id.h1a"]')).toHaveValue("Jelajahi alamnya.");
    await page.getByRole("button", { name: "Pratinjau teks" }).click();
    await expect(page.locator("p").filter({ hasText: "Explore nature." })).toBeVisible();
    await expect(page.getByText(/V2 · Draf/)).toBeVisible();
  });
});
