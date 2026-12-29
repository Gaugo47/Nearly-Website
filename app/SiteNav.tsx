import { sitePath } from "./site";
import LanguageSwitch from "./LanguageSwitch";
import Logo from "./Logo";

export default function SiteNav({ current = "application" }: { current?: "application" | "tools" | "blog" | "none" }) {
  return (
    <nav className="top-nav" aria-label="Navigation principale">
      <Logo />
      <div className="top-nav__links">
        <a href={sitePath("/")} aria-current={current === "application" ? "page" : undefined}>L’application</a>
        <a href={sitePath("/outils/")} aria-current={current === "tools" ? "page" : undefined}>Jeux &amp; outils</a>
        <a href={sitePath("/blog/")} aria-current={current === "blog" ? "page" : undefined}>Blog</a>
      </div>
      <div className="top-nav__actions"><LanguageSwitch language="fr" /><a className="chunky chunky--yellow" href={sitePath("/#telecharger")}>Télécharger</a></div>
    </nav>
  );
}
