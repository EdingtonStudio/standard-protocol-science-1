import { COMPLIANCE_WARNING } from "@/lib/products";

export function ComplianceBand() {
  return (
    <section id="compliance" className="border-y border-line bg-ink-soft">
      <div className="mx-auto max-w-[1320px] px-5 py-10 md:px-8">
        <div className="frame bg-panel/60 p-6 md:p-8">
          <div className="flex flex-col gap-5 md:flex-row md:items-start md:gap-8">
            <div className="flex items-center gap-3">
              <span
                aria-hidden
                className="flex h-9 w-9 shrink-0 items-center justify-center border border-od text-od-bright"
              >
                !
              </span>
              <span className="kicker text-od-bright">REQUIRED&nbsp;LANGUAGE</span>
            </div>
            <p className="mono max-w-3xl text-[0.78rem] leading-relaxed tracking-[0.04em] text-bone-dim">
              {COMPLIANCE_WARNING}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
