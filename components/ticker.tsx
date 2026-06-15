const ITEMS = [
  "RESEARCH USE ONLY — NOT FOR HUMAN CONSUMPTION",
  "≥ 99% HPLC-VERIFIED PURITY",
  "40–50% BELOW MARKET",
  "EVERY BATCH DOCUMENTED",
  "THE COMPOUND IS THE PROTOCOL",
];

export function Ticker() {
  const sequence = [...ITEMS, ...ITEMS];
  return (
    <div className="overflow-hidden border-b border-line bg-od/25 text-bone">
      <div className="ticker-track py-2">
        {sequence.map((item, i) => (
          <span
            key={i}
            className="mono flex items-center gap-6 px-6 text-[0.64rem] tracking-[0.28em] text-bone-dim"
          >
            <span aria-hidden className="text-od-bright">
              ◆
            </span>
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
