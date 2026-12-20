import Link from "next/link";

// Shared nav across every page. Per Addee (2026-12-20): remove "Din
// Solmiljödesign" and the old "Produkter & Tillval" entirely — the old
// page is being retired, and "Inspireras" is also dropped. "Produkter"
// now points at the real sortiment hub (/produkter, née the hidden/
// noindexed "Uterum, pergola, altan, glaspartier och inglasning" page).
const LINKS = [
  { href: "/produkter", label: "Produkter" },
  { href: "/sa-gar-det-till", label: "Så går det till" },
  { href: "/om-oss", label: "Om oss" },
];

export default function Nav({ dark = true }: { dark?: boolean }) {
  const text = dark ? "text-white/90" : "text-black/80";
  const border = dark ? "border-white/50" : "border-black/30";

  return (
    <nav
      className={`relative z-10 flex items-center justify-between px-10 py-7 text-[13px] font-medium tracking-wide ${text}`}
    >
      <Link href="/" className="font-heading text-lg font-bold tracking-tight">
        SOLMILJÖ
      </Link>
      <div className="hidden gap-10 md:flex">
        {LINKS.map((link) => (
          <Link key={link.href} href={link.href}>
            {link.label}
          </Link>
        ))}
      </div>
      <Link
        href="/boka-radgivning"
        className={`rounded-full border px-5 py-2 text-xs ${border}`}
      >
        Boka rådgivning
      </Link>
    </nav>
  );
}
