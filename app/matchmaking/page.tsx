// Take2 Matchmaking page (take2.social/matchmaking)
// Text comes from app/copy.ts ("Matchmaking" section) and can be edited in Notion.
import type { Metadata } from "next";
import { getCopy } from "../content";
import Nav from "../Nav";
import { type TierOption } from "./ApplyForm";
import TierStage from "./TierStage";
import FaqList from "./FaqList";

export const revalidate = 60;

// The three membership tiers. Tier 3 is highlighted.
const TIERS = [1, 2, 3];
const FEATURES = [1, 2, 3, 4];
// Display order. 10 and 11 were added later; numbers stay fixed so Notion overrides keep matching.
const FAQS = [1, 2, 10, 11, 3, 4, 5, 6, 7, 8, 9];

export async function generateMetadata(): Promise<Metadata> {
  const c = await getCopy();
  return { title: `${c.t("nav.matchmaking")} | Take2`, description: c.t("match.text") };
}

export default async function Matchmaking() {
  const c = await getCopy();
  const tierOptions: TierOption[] = TIERS.map((n) => ({
    value: c.t(`match.tier.${n}.name`),
    label: `${c.t(`match.tier.${n}.name`)} · ${c.t(`match.tier.${n}.price`)}/month`,
    payment: { label: c.t(`match.pay.${n}`), url: c.href(`match.pay.${n}`) },
    reviewed: n === 3, // only Diamond is by application; Classic and Concierge join directly
  }));

  return (
    <>
<header className="hero hero-match" id="top">
  <img className="hero-bg" src="/assets/matchmaking-hero.jpg" alt="" width="1472" height="824" />
  <div className="hero-shade" aria-hidden="true"></div>

  <Nav c={c} />

  <div className="hero-copy">
    <p className="hero-eyebrow">{c.t("match.eyebrow")}</p>
    <h1>{c.t("match.title")}</h1>
    <p>{c.t("match.text")}</p>
    <a className="btn btn-green" href={c.href("match.button")}>{c.t("match.button")} <span aria-hidden="true">→</span></a>
  </div>
</header>

<main className="match-page">

  <section id="tiers" className="tiers">
    <div className="wrap">
      <div className="tiers-head">
        <p className="eyebrow eyebrow-light">{c.t("match.tiers.eyebrow")}</p>
        <h2 className="serif-xl">{c.t("match.tiers.title")}</h2>
        {c.t("match.tiers.note") && <p>{c.t("match.tiers.note")}</p>}
      </div>
      <TierStage
        tiers={tierOptions}
        textConsent={c.t("match.apply.consent")}
        intro={{
          eyebrow: c.t("match.apply.eyebrow"),
          title: c.t("match.apply.title"),
          text: c.t("match.apply.text"),
          textReviewed: c.t("match.apply.text.review"),
          notes: [
            { text: c.t("match.apply.note.3"), href: c.href("match.apply.note.3") },
          ],
        }}
      >
        {TIERS.map((n) => {
          const k = `match.tier.${n}`;
          const featured = n === 3;
          return (
            <article key={n} className={`tier-card tier-${n}${featured ? " tier-featured" : ""}`}>
              {featured && <span className="tier-badge">{c.t(`${k}.badge`)}</span>}
              <h3 className="tier-name">{c.t(`${k}.name`)}</h3>
              <p className="tier-tagline">{c.t(`${k}.tagline`)}</p>
              <p className="tier-price"><span>{c.t(`${k}.price`)}</span> / month</p>
              <p className="tier-price-note">{c.t(`${k}.priceNote`)}</p>
              <p className="tier-deposit">{c.t(`${k}.deposit`)}</p>
              <ul className="tier-features">
                {c.t(`${k}.includes`) && <li className="tier-includes">{c.t(`${k}.includes`)}</li>}
                {FEATURES.map((f) => c.t(`${k}.f${f}`)).filter(Boolean).map((text) => <li key={text}>{text}</li>)}
              </ul>
              <a className="btn tier-btn" href={c.href(`${k}.button`)}>{c.t(`${k}.button`)} <span className="tier-arrow" aria-hidden="true">→</span></a>
            </article>
          );
        })}
      </TierStage>
    </div>
  </section>

  <section id="faq" className="faq">
    <div className="wrap faq-inner">
      <div>
        <p className="eyebrow">{c.t("match.faq.eyebrow")}</p>
        <h2 className="serif-lg">{c.t("match.faq.title")}</h2>
      </div>
      <FaqList items={FAQS.filter((n) => c.t(`match.faq.${n}.q`)).map((n) => ({ q: c.t(`match.faq.${n}.q`), a: c.t(`match.faq.${n}.a`) }))} />
    </div>
  </section>

</main>

<footer className="footer-match">
  <div className="wrap footer-match-inner">
    <a href="/" className="footer-word" aria-label="Take2 home">Take2</a>
    <p>{c.t("footer.tagline")}</p>
    <div className="footer-match-links">
      <a href={c.href("footer.instagram")} target="_blank" rel="noopener">{c.t("footer.instagram")}</a>
      <a href={c.href("footer.contact")}>{c.t("footer.contact")}</a>
      <a href={c.href("footer.luma")} target="_blank" rel="noopener">{c.t("footer.luma")}</a>
    </div>
  </div>
</footer>
    </>
  );
}
