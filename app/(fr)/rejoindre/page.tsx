import { pageAlternates } from "../../language";
import type { Metadata } from "next";
import { sitePath } from "../../site";
import JoinInvite from "../../JoinInvite";

// A personal link, not a page to find: kept out of search and the sitemap.
export const metadata: Metadata = {
  title: "Rejoindre un espace",
  description: "Une invitation à rejoindre un espace privé sur Nearly.",
  alternates: pageAlternates("/rejoindre/"),
  robots: { index: false, follow: false },
};

export default function JoinPage() {
  return (
    <main className="join-page">
      <img className="join-cast" src={sitePath("/accueil/img/pet-bear.webp")} alt="" width={420} height={420} />
      <a className="join-brand" href={sitePath("/")} aria-label="Nearly, accueil">
        <img src={sitePath("/media/nearly-app-icon-liquid-glass-v2.png")} alt="Nearly" width={56} height={56} />
      </a>
      <JoinInvite />
    </main>
  );
}
