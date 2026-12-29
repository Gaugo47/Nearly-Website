import { sitePath } from "./site";
import Logo from "./Logo";
import { AnalyticsSettingsButton } from "./AnalyticsConsent";

export default function SiteFooter() {
  return (
    <footer className="foot">
      <div className="foot__brand"><Logo /><p>Proches, même à distance.</p></div>
      <div className="foot__links">
        <a href={sitePath("/")}>L’application</a>
        <a href={sitePath("/outils/")}>Jeux &amp; outils</a>
        <a href={sitePath("/blog/")}>Blog</a>
        <a href={sitePath("/#faq")}>FAQ</a>
        <a href={sitePath("/contact/")}>Contact &amp; assistance</a>
        <a href={sitePath("/conditions-liste-attente")}>Conditions</a>
        <a href={sitePath("/confidentialite")}>Confidentialité</a>
        <a href={sitePath("/mentions-legales")}>Mentions légales</a>
        <a href={sitePath("/cgu/")}>CGU de l’app</a>
        <a href={sitePath("/confidentialite-app/")}>Données de l’app</a>
        <AnalyticsSettingsButton />
        <span>© 2026 Nearly</span>
      </div>
    </footer>
  );
}
