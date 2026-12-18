"use client";
// Wraps the three tier cards. Clicking a card's "Apply for …" link (#apply-1, -2, -3)
// slides that card to the left, hides the others, and opens the intake form beside it.
// "#apply" alone just scrolls to the cards.
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import ApplyForm, { type TierOption } from "./ApplyForm";

type Intro = { eyebrow: string; title: string; text: string; textReviewed: string; notes: { text: string; href?: string }[] };

// Switching tiers from inside the form is quiet on purpose: nothing travels and the page never scrolls.
// The card stays in place while its color eases over; the old words fade out quickly and the new ones
// fade in a moment later. The form's color, amount due and button change on the same clock.
const SWITCH = { dur: 450, ease: "cubic-bezier(.4,0,.2,1)", reveal: 120 };

export default function TierStage({ tiers, textConsent, intro, children }: {
  tiers: TierOption[];
  textConsent: string;
  intro: Intro;
  children: ReactNode;
}) {
  const [sel, setSel] = useState<number | null>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const [minH, setMinH] = useState<number | undefined>();
  const [switching, setSwitching] = useState(false);

  useEffect(() => {
    const fromHash = () => {
      const m = window.location.hash.match(/^#apply(?:-(\d))?$/);
      if (!m) return;
      const n = m[1] ? Number(m[1]) : null;
      if (n && tiers[n - 1]) setSel(n);
      document.getElementById("tiers")?.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, [tiers]);

  // The form sits on top of the two hidden columns; keep the stage tall enough for it.
  useEffect(() => {
    const panel = panelRef.current;
    if (!panel || sel === null) { setMinH(undefined); return; }
    const ro = new ResizeObserver(() => setMinH(panel.offsetHeight));
    ro.observe(panel);
    return () => ro.disconnect();
  }, [sel]);

  // On wide screens the membership list sits at the foot of the card column; the card keeps room for it.
  useEffect(() => {
    const stage = stageRef.current;
    const alt = stage?.querySelector<HTMLElement>(".intake-alt");
    if (!stage || !alt) return;
    const ro = new ResizeObserver(() => stage.style.setProperty("--alt-h", `${alt.offsetHeight}px`));
    ro.observe(alt);
    return () => { ro.disconnect(); stage.style.removeProperty("--alt-h"); };
  }, [sel]);

  // Swap to another tier from inside the form. Typed details stay.
  function switchTo(n: number) {
    if (n === sel) return;
    const stage = stageRef.current;
    if (!stage) { setSel(n); return; }
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduce) {
      stage.style.setProperty("--sw-dur", `${SWITCH.dur}ms`);
      stage.style.setProperty("--sw-ease", SWITCH.ease);
      stage.style.setProperty("--sw-delay", "0ms");
      stage.style.setProperty("--sw-reveal", `${SWITCH.reveal}ms`);
    }
    const oldEl = stage.querySelector<HTMLElement>(`.tier-${sel}`);
    pending.current = { n, reduce, oldEl, oldTransform: oldEl ? getComputedStyle(oldEl).transform : "none" };
    setSwitching(true);
    setSel(n);
    history.replaceState(null, "", `#apply-${n}`);
    window.setTimeout(() => {
      setSwitching(false);
      for (const k of ["--sw-dur", "--sw-ease", "--sw-delay", "--sw-reveal"]) stage.style.removeProperty(k);
    }, SWITCH.dur + 700);
  }

  // Runs right after the switch is drawn, before the browser paints it.
  const pending = useRef<null | { n: number; reduce: boolean; oldEl: HTMLElement | null; oldTransform: string }>(null);
  useLayoutEffect(() => {
    const p = pending.current;
    if (!p || p.n !== sel) return;
    pending.current = null;
    const { n, reduce, oldEl, oldTransform } = p;
    const newEl = stageRef.current?.querySelector<HTMLElement>(`.tier-${n}`);
    if (!newEl || reduce) return;
    const { dur, ease, reveal } = SWITCH;
    const vis = { visibility: "visible" as const };

    // The new card fades in over the old one, which stays exactly where it is while it fades out.
    newEl.animate([{ opacity: 0, ...vis }, { opacity: 1, ...vis }], { duration: dur, easing: ease, fill: "backwards" });
    if (oldEl && oldEl !== newEl && getComputedStyle(oldEl).display !== "none") {
      const at = oldTransform === "none" ? "none" : oldTransform;
      oldEl.animate([{ transform: at, opacity: 1, ...vis }, { transform: at, opacity: 0, ...vis }], { duration: dur, easing: "linear" });
      Array.from(oldEl.children).forEach((c) => (c as HTMLElement).animate(
        [{ opacity: 1 }, { opacity: 0, offset: 0.3 }, { opacity: 0 }], { duration: dur, easing: "ease-out" },
      ));
    }
    // The new words arrive a moment later, top to bottom, settling a few pixels.
    Array.from(newEl.children).forEach((w, i) => (w as HTMLElement).animate(
      [{ opacity: 0, transform: "translateY(6px)" }, { opacity: 1, transform: "none" }],
      { duration: 560, delay: reveal + i * 30, easing: "cubic-bezier(.22,1,.36,1)", fill: "backwards" },
    ));
  }, [sel]);

  function back() {
    setSel(null);
    history.replaceState(null, "", window.location.pathname + window.location.search);
    stageRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  const tier = sel ? tiers[sel - 1] : undefined;

  return (
    <div ref={stageRef} className={`tier-stage${sel ? " is-focus" : ""}${switching ? " is-switching" : ""}`} data-sel={sel ?? undefined} style={{ minHeight: minH }}>
      <div className="tier-grid">{children}</div>
      <div ref={panelRef} className="intake" aria-hidden={!tier} inert={!tier}>
        {tier && (
          <div className="intake-inner">
            <button type="button" className="intake-close" onClick={back} aria-label="View all memberships" title="View all memberships">
              <span aria-hidden="true"></span>
            </button>
            <h3 className="intake-title">{intro.title}</h3>
            <p className="intake-lede">{tier.reviewed ? intro.textReviewed : intro.text}</p>
            <ApplyForm tier={tier} textConsent={textConsent} />
            <p className="intake-notes">
              {intro.notes.map((n, i) => (
                <span key={n.text}>
                  {i > 0 && <span aria-hidden="true"> · </span>}
                  {n.href ? <a href={n.href}>{n.text}</a> : n.text}
                </span>
              ))}
            </p>
          </div>
        )}
      </div>
      {tier && (
        <nav className="intake-alt" aria-label="Other memberships">
          <p>Other memberships</p>
          <ul>
            {tiers.map((t, i) => {
              if (i + 1 === sel) return null;
              const [name, price] = t.label.split(" · ");
              return (
                <li key={t.value}>
                  <button type="button" onClick={() => switchTo(i + 1)}>
                    <strong>{name}</strong>
                    <small>{price}</small>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </div>
  );
}
