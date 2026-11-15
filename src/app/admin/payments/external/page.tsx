import Link from "next/link";
import { and, asc, eq, gt, inArray, sql } from "drizzle-orm";

import { db } from "@/db/client";
import {
  campaigns, corporateAccounts, corporatePrograms, donations, expeditionBookings, expeditionDepartures, expeditions, paymentOperations, paymentTransactions, expeditionBookingPayments
} from "@/db/schema";
import { AdminPageHeader, adminInputClassName, adminSelectClassName } from "@/components/admin-ui";
import { Button } from "@/components/ui/button";
import { requireRole } from "@/lib/auth";
import { resolveLegacyPaymentAction, saveExternalPaymentAction } from "@/lib/external-payment-actions";
import { usesWhatsAppOperations } from "@/lib/operating-mode";
import { formatCurrency } from "@/lib/utils";

const path = "/admin/payments/external";
const kinds = { donation: "Donasi", adoption: "Adopsi", expedition: "Ekspedisi", corporate: "Corporate" } as const;
const queueStates = ["created", "pending"] as const;
const errors: Record<string, string> = {
  invalid: "Periksa input pembayaran.",
  duplicate: "Referensi ini sudah dicatat. Periksa riwayat transaksi sebelum mencoba lagi.",
  capacity: "Kursi sudah tidak tersedia. Hubungi peserta untuk memindahkan jadwal atau mengembalikan dana.",
  departure: "Keberangkatan atau mata uang tidak sesuai.",
  academy: "Peserta perlu memiliki sertifikat Academy yang diwajibkan.",
  "legacy-reference": "Referensi cocok dengan checkout lama. Gunakan antrean rekonsiliasi.",
  request: "Permintaan ekspedisi tidak cocok dengan booking ini.",
  campaign: "Kampanye atau mata uang tidak sesuai.",
  program: "Program corporate tidak ditemukan.",
  currency: "Mata uang pembayaran tidak cocok dengan program atau kampanye.",
  "goal-policy": "Gunakan pengaturan progres kampanye yang sama dengan setoran sebelumnya.",
  legacy: "Status transaksi tidak mendukung perubahan yang dipilih."
};

export default async function ExternalPaymentsPage({ searchParams }: {
  searchParams: Promise<{ kind?: string; saved?: string; error?: string; page?: string }>;
}) {
  await requireRole(["admin"], path);
  const query = await searchParams;
  const kind = query.kind && Object.hasOwn(kinds, query.kind) ? query.kind as keyof typeof kinds : "donation";
  const queuePage = Math.max(1, Math.min(10000, Number.parseInt(query.page ?? "1", 10) || 1));
  const enabled = usesWhatsAppOperations();
  const [campaignRows, departureRows, programs, pendingDonations, pendingBookings, notices] = await Promise.all([
    db.select({ id: campaigns.id, title: campaigns.title, currency: campaigns.currency }).from(campaigns)
      .where(inArray(campaigns.status, ["published", "funded", "completed"])).orderBy(asc(campaigns.title)),
    db.select({ id: expeditionDepartures.id, startsAt: expeditionDepartures.startsAt, title: expeditions.title, currency: expeditions.currency })
      .from(expeditionDepartures).innerJoin(expeditions, eq(expeditions.id, expeditionDepartures.expeditionId))
      .where(and(inArray(expeditionDepartures.status, ["open", "full", "cancelled"]), gt(expeditionDepartures.startsAt, new Date()))).orderBy(asc(expeditionDepartures.startsAt)),
    db.select({ id: corporatePrograms.id, title: corporatePrograms.name, currency: corporatePrograms.currency, account: corporateAccounts.name })
      .from(corporatePrograms).innerJoin(corporateAccounts, eq(corporateAccounts.id, corporatePrograms.corporateAccountId)),
    db.select({ id: donations.id, amount: donations.amount, currency: donations.currency, title: campaigns.title,
      reference: sql<string | null>`(select ${paymentTransactions.providerReference} from ${paymentTransactions} where ${paymentTransactions.donationId} = ${donations.id} order by ${paymentTransactions.updatedAt} desc limit 1)` }).from(donations)
      .innerJoin(campaigns, eq(campaigns.id, donations.campaignId)).where(inArray(donations.status, [...queueStates]))
      .orderBy(asc(donations.createdAt), asc(donations.id)).limit(25).offset((queuePage - 1) * 25),
    db.select({ id: expeditionBookings.id, code: expeditionBookings.bookingCode, amount: expeditionBookings.totalAmount, currency: expeditionBookings.currency, title: expeditions.title,
      reference: sql<string | null>`(select ${expeditionBookingPayments.providerReference} from ${expeditionBookingPayments} where ${expeditionBookingPayments.bookingId} = ${expeditionBookings.id} order by ${expeditionBookingPayments.updatedAt} desc limit 1)` })
      .from(expeditionBookings).innerJoin(expeditions, eq(expeditions.id, expeditionBookings.expeditionId))
      .where(inArray(expeditionBookings.paymentStatus, [...queueStates]))
      .orderBy(asc(expeditionBookings.bookedAt), asc(expeditionBookings.id)).limit(25).offset((queuePage - 1) * 25),
    db.select().from(paymentOperations).where(and(eq(paymentOperations.status, "pending"), eq(paymentOperations.operationType, "legacy_provider_notice")))
      .orderBy(asc(paymentOperations.createdAt), asc(paymentOperations.id)).limit(25).offset((queuePage - 1) * 25)
  ]);
  const queue = new Map(pendingDonations.map((row) => [row.id, { ...row, kind: "donation", reference: row.reference ?? row.id, observed: null as string | null }]));
  for (const row of pendingBookings) queue.set(row.id, { ...row, kind: "expedition", reference: row.reference ?? row.code, observed: null });
  for (const row of notices) {
    const id = row.bookingId ?? row.donationId;
    if (id) {
      const current = queue.get(id);
      const observation = row.metadata as { observedStatus?: string } | null;
      queue.set(id, { id, kind: row.bookingId ? "expedition" : "donation", title: current?.title ?? "Notifikasi provider",
        amount: row.amount ?? current?.amount ?? "0", currency: row.currency, reference: row.providerReference ?? id, observed: observation?.observedStatus ?? null });
    }
  }

  return (
    <div className="space-y-6">
      <AdminPageHeader eyebrow="Keuangan" title="Pembayaran eksternal" description="Catat dana yang sudah diterima dan rekonsiliasi transaksi checkout lama." actionHref="/admin/payments" actionLabel="Riwayat pembayaran" />
      {query.saved ? <p role="status" className="rounded-xl bg-kelp-100 p-4 text-kelp-700">Pembayaran disimpan.</p> : null}
      {query.error ? <p role="alert" className="rounded-xl bg-coral-100 p-4 text-coral-700">{errors[query.error] ?? errors.invalid}</p> : null}
      {enabled ? <>
      <nav className="flex flex-wrap gap-2" aria-label="Jenis pembayaran">
        {Object.entries(kinds).map(([value, label]) => (
          <Link aria-current={kind === value ? "page" : undefined} href={`${path}?kind=${value}`} key={value} className="rounded-full border border-ocean-900/15 px-4 py-2 font-bold aria-[current=page]:bg-ocean-900 aria-[current=page]:text-white">{label}</Link>
        ))}
      </nav>
      <form action={saveExternalPaymentAction} className="grid gap-4 rounded-2xl border border-ocean-900/10 bg-white p-5 sm:grid-cols-2">
        <input type="hidden" name="kind" value={kind} />
        {kind !== "expedition" ? <label className="grid gap-1 text-sm font-bold">Kampanye<select className={adminSelectClassName} name="campaignId" required>
          <option value="">Pilih kampanye</option>
          {campaignRows.map((row) => <option key={row.id} value={row.id}>{row.title} · {row.currency}</option>)}
        </select></label> : null}
        {kind === "corporate" ? <>
          <label className="grid gap-1 text-sm font-bold">Program corporate<select className={adminSelectClassName} name="programId" required>
            <option value="">Pilih program</option>
            {programs.map((row) => <option key={row.id} value={row.id}>{row.account} · {row.title} · {row.currency}</option>)}
          </select></label>
          <label className="flex items-center gap-2"><input type="checkbox" name="countsTowardGoal" /> Tampilkan sebagai progres kampanye publik</label>
        </> : <>
          <label className="grid gap-1 text-sm font-bold">Nama kontak<input className={adminInputClassName} name="contactName" maxLength={160} required /></label>
          <label className="grid gap-1 text-sm font-bold">Email kontak<input className={adminInputClassName} name="contactEmail" type="email" /></label>
        </>}
        {kind === "expedition" ? <>
          <label className="grid gap-1 text-sm font-bold">Keberangkatan<select className={adminSelectClassName} name="departureId" required>
            <option value="">Pilih keberangkatan</option>
            {departureRows.map((row) => <option key={row.id} value={row.id}>{row.title} · {row.startsAt.toLocaleDateString("id-ID", { timeZone: "Asia/Jakarta" })} · {row.currency}</option>)}
          </select></label>
          <label className="grid gap-1 text-sm font-bold">Nama peserta, satu nama per baris<textarea className={adminInputClassName} rows={3} name="participants" /></label>
          <label className="grid gap-1 text-sm font-bold">Referensi refund, khusus dana yang dikembalikan sebelum booking<input className={adminInputClassName} name="refundReference" maxLength={120} /></label>
          <label className="grid gap-1 text-sm font-bold">ID permintaan lama, bila ada<input className={adminInputClassName} name="requestId" /></label>
        </> : null}
        <label className="grid gap-1 text-sm font-bold">Jumlah diterima<input className={adminInputClassName} name="amount" type="number" min="0.01" step="0.01" required /></label>
        <label className="grid gap-1 text-sm font-bold">Mata uang<select className={adminSelectClassName} name="currency">{["IDR", "USD", "EUR", "JPY"].map((value) => <option key={value}>{value}</option>)}</select></label>
        <label className="grid gap-1 text-sm font-bold">Tanggal diterima (WIB)<input className={adminInputClassName} name="date" type="date" required /></label>
        <label className="grid gap-1 text-sm font-bold">Referensi transfer<input className={adminInputClassName} name="reference" maxLength={120} required /></label>
        <div className="sm:col-span-2"><Button type="submit">Catat pembayaran</Button></div>
      </form>
      <section className="grid gap-4">
        <h2 className="text-xl font-bold">Antrean transaksi lama</h2>
        <p>Periksa status provider atau bukti transfer. Tutup instruksi pembayaran lama sebelum meminta pembayaran baru lewat WhatsApp.</p>
        {Array.from(queue.values(), (row) => <form key={row.id} action={resolveLegacyPaymentAction} className="grid gap-3 rounded-2xl border border-ocean-900/10 bg-white p-4">
          <input type="hidden" name="entityId" value={row.id} /><input type="hidden" name="kind" value={row.kind} />
          <p className="font-bold">{row.title} · {formatCurrency(Number(row.amount), row.currency)}</p>
          <p className="break-all text-xs">{row.reference}{row.observed ? ` · Status provider: ${row.observed}` : ""}</p>
          <Link className="w-fit text-sm font-bold text-ocean-700 underline" href={row.kind === "expedition" ? "/admin/expeditions/payments" : "/admin/campaigns/payments"}>Lihat bukti dan riwayat pembayaran</Link>
          <label className="grid gap-1 text-sm font-bold">Status setelah verifikasi<select className={adminSelectClassName} name="status">
            <option value="paid">Dana diterima</option><option value="expired">Instruksi lama ditutup</option><option value="refunded">Dana dikembalikan</option>
          </select></label>
          <label className="grid gap-1 text-sm font-bold">Catatan pemeriksaan<input className={adminInputClassName} name="note" minLength={5} maxLength={500} required /></label>
          <div><Button type="submit">Simpan hasil rekonsiliasi</Button></div>
        </form>)}
        {queue.size === 0 ? <p>Antrean kosong pada halaman ini.</p> : null}
        <div className="flex gap-4">
          {queuePage > 1 ? <Link href={`${path}?kind=${kind}&page=${queuePage - 1}`}>Sebelumnya</Link> : null}
          {[pendingDonations.length, pendingBookings.length, notices.length].includes(25) ? <Link href={`${path}?kind=${kind}&page=${queuePage + 1}`}>Selanjutnya</Link> : null}
        </div>
      </section>
      </> : <p>Aktifkan mode operasional WhatsApp untuk mencatat pembayaran eksternal.</p>}
    </div>
  );
}
