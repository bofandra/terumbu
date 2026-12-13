import Image from "next/image";
import Link from "next/link";

import type { SupportedLocale } from "@/lib/user-preferences";
import { localizedSeoPath, publicLocaleHref } from "@/lib/public-locale-routing";
import { terumbuWhatsApp } from "@/lib/whatsapp";

export function SiteFooter({ locale = "en", referenceDesign = false,description }: { locale?: SupportedLocale; description?:string; referenceDesign?: boolean }) {
  const labels =
    locale === "id"
      ? {
          description: "Pendanaan konservasi, pengalaman lapangan, pembelajaran, dan rekam dampak terverifikasi untuk ekosistem pesisir Indonesia.",
          platform: "Platform",
          account: "Akun",
          trust: "Kepercayaan",
          links: [
            { label: "Jelajahi ekspedisi", href: "/expeditions" },
            { label: "Dukung proyek", href: "/campaigns" },
            { label: "Peta dampak", href: "/impact-map" },
            { label: "Akademi", href: "/academy" },
            { label: "Destinasi", href: "/destinations" },
            { label: "Tentang Terumbu", href: "/about" }
          ],
          join: "Gabung Terumbu",
          dashboard: "Dasbor",
          myImpact: "Dampak Saya",
          corporate: "Corporate",
          verifiedPartners: "Mitra terverifikasi",
          fieldEvidence: "Bukti lapangan",
          transparency: "Transparansi keuangan"
        }
      : {
          description: "Conservation funding, field experiences, learning, and verified impact records for Indonesia's coastal ecosystems.",
          platform: "Platform",
          account: "Account",
          trust: "Trust",
          links: [
            { label: "Explore expeditions", href: "/expeditions" },
            { label: "Support projects", href: "/campaigns" },
            { label: "Impact map", href: "/impact-map" },
            { label: "Academy", href: "/academy" },
            { label: "Destinations", href: "/destinations" },
            { label: "About Terumbu", href: "/about" }
          ],
          join: "Join Terumbu",
          dashboard: "Dashboard",
          myImpact: "My Impact",
          corporate: "Corporate",
          verifiedPartners: "Verified partners",
          fieldEvidence: "Field evidence",
          transparency: "Financial transparency"
        };

  if (referenceDesign) {
    const id = locale === "id";
    const sections = [
      { title: "Platform", links: [
        { href: localizedSeoPath("/expeditions", locale), label: id ? "Ekspedisi Konservasi" : "Conservation Expeditions" },
        { href: "/campaigns", label: id ? "Dukung Kampanye" : "Support Campaigns" },
        { href: localizedSeoPath("/impact-map", locale), label: id ? "Jejak Dampak" : "Impact Map" },
        { href: "/academy", label: "Terumbu Academy" }
      ] },
      { title: id ? "Tentang Kami" : "About Us", links: [
        { href: "/signup", label: id ? "Gabung Terumbu" : "Join Terumbu" },
        { href: terumbuWhatsApp("corporate", locale), label: id ? "Bisnis & Korporasi" : "Business & Corporate" },
        { href: "/about#partners", label: id ? "Mitra Kami" : "Our Partners" },
        { href: "/privacy", label: id ? "Kebijakan Privasi & Transparansi" : "Privacy & Transparency" }
      ] }
    ];
    return (
      <footer className="public-footer reference-footer bg-[var(--public-navy)] text-white" id="footer">
        <div className="reference-footer-shell reference-footer-grid">
          <div className="reference-footer-brand">
            <Link href={localizedSeoPath("/", locale)} aria-label="Terumbu.eco">
              <Image src="/terumbu/terumbu-logo.png" alt="" width={1600} height={321} sizes="198px" />
            </Link>
            <p>{description||labels.description}</p>
          </div>
          {sections.map((section) => (
            <nav key={section.title} aria-label={section.title}>
              <p>{section.title}</p>
              {section.links.map(({ href, label }) => <Link href={href} key={href}>{label}</Link>)}
            </nav>
          ))}
        </div>
        <div className="reference-footer-shell reference-footer-bottom">© {new Date().getUTCFullYear()} Terumbu Lestari Nusantara · <a href="/terumbu/20261207/credits.txt">{id?"Kredit foto":"Photo credits"}</a></div>
      </footer>
    );
  }

  return (
    <footer className="public-footer bg-[var(--public-navy)] text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.2fr_2fr] lg:px-8">
        <div>
          <Link href={localizedSeoPath("/", locale)} className="inline-block" aria-label="Terumbu.world">
            <Image src="/terumbu/terumbu-logo.png" alt="" width={1600} height={321} sizes="154px" className="h-auto w-[154px] brightness-0 invert" />
          </Link>
          <p className="mt-4 max-w-md text-sm leading-6 text-white/80">
            {description||labels.description}
          </p>
        </div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--public-lime)]">{labels.platform}</h2>
            <ul className="mt-4 space-y-3 text-sm text-white/80">
              {labels.links.map((item) => (
                <li key={item.href}>
                  <Link href={publicLocaleHref(item.href, locale)} className="hover:text-[var(--public-lime)]">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--public-lime)]">{labels.account}</h2>
            <ul className="mt-4 space-y-3 text-sm text-white/80">
              <li><Link href="/signup" className="hover:text-[var(--public-lime)]">{labels.join}</Link></li>
              <li><Link href="/dashboard" className="hover:text-[var(--public-lime)]">{labels.dashboard}</Link></li>
              <li><Link href="/dashboard/impact" className="hover:text-[var(--public-lime)]">{labels.myImpact}</Link></li>
              <li><Link href="/corporate/dashboard" className="hover:text-[var(--public-lime)]">{labels.corporate}</Link></li>
            </ul>
          </div>
          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--public-lime)]">{labels.trust}</h2>
            <ul className="mt-4 space-y-3 text-sm text-white/80">
              <li>{labels.verifiedPartners}</li>
              <li>{labels.fieldEvidence}</li>
              <li>{labels.transparency}</li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
