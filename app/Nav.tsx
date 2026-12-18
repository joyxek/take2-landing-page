// Main menu, shared by every page.
// On the homepage the section links scroll the page; on other pages they go back to the homepage section.
import Link from "next/link";
import type { Copy } from "./content";

export default function Nav({ c, home = false }: { c: Copy; home?: boolean }) {
  const base = home ? "" : "/";
  return (
    <nav className="nav" aria-label="Main">
      <div className="nav-side">
        <a href={`${base}#events`}>{c.t("nav.events")}</a>
        <a href={`${base}#philosophy`}>{c.t("nav.philosophy")}</a>
        <Link href="/matchmaking">{c.t("nav.matchmaking")}</Link>
      </div>
      <a href={home ? "#top" : "/"} className="nav-mark" aria-label="Take2 home"><img src="/assets/take2-wordmark-green.png" alt="Take2" width="641" height="275" /></a>
      <div className="nav-side nav-right">
        <a href={`${base}#how`}>{c.t("nav.how")}</a>
        <a href={c.href("nav.join")} target="_blank" rel="noopener">{c.t("nav.join")}</a>
      </div>
    </nav>
  );
}
