"use client";

import { useState } from "react";

export type AccordionItem = { title: string; body: React.ReactNode };

export function Accordion({ items }: { items: AccordionItem[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="border-t border-line">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={i} className="border-b border-line">
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : i)}
              className="flex w-full items-center justify-between py-4 text-left"
              aria-expanded={isOpen}
            >
              <span className="kicker text-bone">{item.title}</span>
              <span className="mono text-od-bright">{isOpen ? "−" : "+"}</span>
            </button>
            {isOpen && (
              <div className="pb-5 text-[0.9rem] leading-relaxed text-bone-dim">
                {item.body}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
