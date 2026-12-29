import { sitePath } from "./site";

/** The Nearly sticker: the app icon and the name on a shared white outline. */
export default function Logo() {
  return (
    <a className="logo" href={sitePath("/")} aria-label="Nearly, accueil">
      <svg viewBox="0 0 186 68" aria-hidden="true">
        <g fill="#fff" stroke="#fff" strokeLinejoin="round"><rect x="8" y="8" width={52} height={52} rx="13" strokeWidth="10" /><text x="70" y="45" strokeWidth="13">Nearly</text></g>
        <image href={sitePath("/accueil/img/icon.webp")} x="8" y="8" width={52} height={52} />
        <text x="70" y="45" fill="#17102B">Nearly</text>
      </svg>
    </a>
  );
}
