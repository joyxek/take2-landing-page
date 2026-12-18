"use client";
// FAQ accordion: one question open at a time, smooth open/close.
import { useId, useState } from "react";

export default function FaqList({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const id = useId();

  return (
    <div className="faq-list faq-accordion">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={i} className={`faq-item${isOpen ? " is-open" : ""}`}>
            <h3>
              <button
                type="button"
                className="faq-q"
                aria-expanded={isOpen}
                aria-controls={`${id}-a${i}`}
                id={`${id}-q${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
              >
                <span>{item.q}</span>
                <span className="faq-icon" aria-hidden="true" />
              </button>
            </h3>
            <div className="faq-a" id={`${id}-a${i}`} role="region" aria-labelledby={`${id}-q${i}`} inert={!isOpen}>
              <div className="faq-a-inner"><p>{item.a}</p></div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
