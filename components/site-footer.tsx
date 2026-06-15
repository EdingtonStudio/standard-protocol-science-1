import Link from "next/link";
import Image from "next/image";

const COLUMNS = [
  {
    title: "CATALOG",
    links: [
      { label: "BPC-157", href: "/products/bpc-157" },
      { label: "TB-500", href: "/products/tb-500" },
      { label: "All compounds", href: "/products/bpc-157" },
    ],
  },
  {
    title: "PROTOCOL",
    links: [
      { label: "Compliance", href: "/#compliance" },
      { label: "Documentation", href: "/#protocol" },
      { label: "Batch lookup", href: "/#protocol" },
    ],
  },
  {
    title: "COMPANY",
    links: [
      { label: "About", href: "/#about" },
      { label: "Contact", href: "/#about" },
      { label: "Terms", href: "/#compliance" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-ink">
      <div className="mx-auto max-w-[1320px] px-5 py-14 md:px-8">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Image
              src="/logos/SPS-Stacked-Logo-offwhite.svg"
              alt="Standard Protocol Sciences"
              width={240}
              height={188}
              className="h-32 w-auto"
            />
            <p className="mono mt-6 max-w-xs text-[0.74rem] leading-relaxed text-bone-faint">
              Research-grade peptide compounds. Built around compliance,
              precision, and access.
            </p>
            <p className="kicker mt-6 text-od-bright">BUILT TO STANDARD.</p>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h3 className="kicker text-bone-faint">{col.title}</h3>
              <ul className="mt-5 space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="mono text-[0.8rem] text-bone-dim transition-colors hover:text-bone"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-line pt-6 text-bone-faint md:flex-row md:items-center md:justify-between">
          <p className="mono text-[0.64rem] tracking-[0.2em]">
            STANDARD PROTOCOL SCIENCES LLC · DOC 001 / REV. A / 2026
          </p>
          <p className="mono text-[0.64rem] tracking-[0.2em]">
            RESEARCH USE ONLY — NOT FOR HUMAN CONSUMPTION
          </p>
        </div>
      </div>
    </footer>
  );
}
