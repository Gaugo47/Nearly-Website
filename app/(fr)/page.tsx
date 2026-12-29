import { sitePath, absoluteUrl, playStoreUrl } from "../site";
import { organization, organizationId, websiteId, jsonLd } from "../seo";
import LanguageSwitch from "../LanguageSwitch";
import Logo from "../Logo";
import SiteFooter from "../SiteFooter";
import WaitlistForm from "../WaitlistForm";
import HomeMotion from "../HomeMotion";
import "../home.css";

// The English generator switches this to "en".
const store = { language: "fr" } as const;
const img = (file: string) => sitePath(`/accueil/img/${file}`);

const faqs = [
  { question: "Pour qui est Nearly ?", answer: "Pour les amis, les familles et les couples, avec la même place pour chaque lien. Vous pouvez avoir plusieurs espaces : votre bande, votre famille, votre couple. À distance ou sous le même toit." },
  { question: "Quand pourrai-je télécharger l’application ?", answer: "Nearly est disponible sur Android, sur Google Play. La version iPhone arrive bientôt : inscrivez-vous à la liste d’attente pour recevoir un e-mail à sa sortie." },
  { question: "Les outils du site nécessitent-ils un compte ?", answer: "Non. Les questions, le test de jeu et le calculateur s’essaient gratuitement sur le site, sans compte Nearly." },
  { question: "Nearly est-il gratuit ?", answer: "Oui, l’accès est gratuit : le calendrier partagé, la carte des souvenirs, les capsules temporelles, le compagnon et les jeux à deux font partie de l’offre gratuite. Un abonnement Premium optionnel, à 9,99 € par mois ou 59,99 € par an, débloque des fonctionnalités supplémentaires." },
  { question: "Quelle différence avec une messagerie ou un réseau social ?", answer: "Nearly ne remplace pas votre messagerie et n’a ni fil public ni abonnés. Chaque espace est réservé aux personnes que vous invitez et s’organise autour de petits rituels : une question du jour, un moment en photo, un jeu, un souvenir à garder." },
  { question: "Nearly est-il réservé aux relations à distance ?", answer: "Non. Le compteur de retrouvailles, la carte et les questions à révélation commune aident quand on vit loin, mais les rituels, le calendrier partagé et les souvenirs servent aussi sous le même toit." },
  { question: "Sur quels appareils et dans quelles langues ?", answer: "Nearly est disponible sur Android et arrive bientôt sur iPhone, en français et en anglais. Le site et ses outils gratuits sont déjà disponibles dans les deux langues." },
  { question: "Comment fonctionnent les espaces privés ?", answer: "Chaque relation garde ses échanges et ses souvenirs dans son espace. Party et Spicy disposent de coffres photo verrouillés. Le mode Spicy est réservé aux adultes et s’active avec un consentement partagé." },
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    organization,
    { "@type": "WebSite", "@id": websiteId, name: "Nearly", alternateName: ["Nearly app", "Application Nearly", "Hello Nearly"], url: absoluteUrl("/"), inLanguage: store.language, publisher: { "@id": organizationId } },
    {
      "@type": "SoftwareApplication",
      name: "Nearly",
      // Several unrelated apps share the name: the alternate names and the domain tell them apart.
      alternateName: ["Nearly app", "Application Nearly", "Nearly — Proches, même à distance"],
      url: absoluteUrl("/"),
      publisher: { "@id": organizationId },
      applicationCategory: "LifestyleApplication",
      operatingSystem: "iOS, Android",
      installUrl: playStoreUrl,
      downloadUrl: playStoreUrl,
      inLanguage: ["fr", "en"],
      description:
        "Un espace privé pour chaque lien : amis, famille et couple. Nearly rapproche vos proches avec des questions, des rituels, des souvenirs et des moments partagés.",
      image: absoluteUrl("/media/nearly-icon.png"),
      featureList: [
        "Question du jour",
        "Humeurs partagées",
        "Moments et souvenirs privés",
        "Calendrier et compteur de retrouvailles",
        "Mini-jeux relationnels",
        "Carte de souvenirs",
        "Idées personnalisées",
        "Compagnon virtuel partagé",
        "Conversations et photos entièrement chiffrées",
        "Coffres-forts photo verrouillés dans les modes Party et Spicy",
        "Protection des captures sur mobile compatible dans les modes Party et Spicy",
        "Party Mode entre amis avec jeux, photos privées et frais partagés",
        "Mode Spicy privé, consenti et protégé par code",
      ],
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "EUR",
        availability: "https://schema.org/PreOrder",
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
  ],
};

export default function Home() {
  return (
    <main className="home-new" id="page">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(structuredData)} />

      {/* hero */}
      <header className="hero-1" id="accueil">
      <nav className="hero-2" aria-label="Navigation principale">
      <Logo />
      <div className="only-l hero-3"><a className="hero-4" href="#apporte">Vos espaces</a><a className="hero-4" href="#niveaux">Les niveaux</a><a className="hero-4" href="#jeux">Les jeux</a><a className="hero-4" href="#widgets">Widgets</a><a className="hero-4" href="#reels">Reels</a><a className="hero-4" href="#outils">Outils gratuits</a><a className="hero-4" href={sitePath("/blog/")}>Blog</a></div>
      <div className="hero-5"><LanguageSwitch language="fr" /><a className="ch hero-7" href="#liste-attente">Télécharger</a></div>
      </nav>

      <div className="hero-8" id="top">
      <h1 className="title" aria-label="Proches, même à distance.">
      <svg className="stk t1" aria-hidden="true" viewBox="-120 0 1140 250"><g textAnchor="middle" fontSize="205" strokeLinejoin="round"><text x="450" y="186" fill="#fff" stroke="#fff" strokeWidth="46">Proches,</text><text x="450" y="186" fill="#FF2B5E">Proches,</text></g></svg>
      <span className="row" aria-hidden="true"><span className="stk t2"><i>même à</i></span><span className="stk t3">distance.<svg viewBox="0 0 60 50"><path d="M60 0C52 30 30 46 0 50 14 38 20 22 18 0Z" fill="#C6F135" /></svg></span></span>
      </h1>
      <p className="hero-9">Un « bien rentré&nbsp;? », une photo un peu floue, votre prochain fou rire. Un espace privé pour garder vos amis, votre famille et votre moitié tout près.</p>
      <div className="hero-10">
      <a className="ch hero-11" href={playStoreUrl} target="_blank" rel="noopener noreferrer">Télécharger sur Google Play</a>
      <a className="ch hero-12" href="#liste-attente">Sur iPhone&nbsp;? Être prévenu·e</a>
      </div>
      </div>

      <div className="only-l" aria-hidden="true">
      <img className="stk hero-13" draggable={false} src={img("st-eiffel.webp")} alt="" />
      <img className="stk hero-14" draggable={false} src={img("st-pizza.webp")} alt="" />
      <img className="stk hero-15" draggable={false} src={img("st-palm.webp")} alt="" />
      <img className="stk hero-16" draggable={false} src={img("st-surf.webp")} alt="" />
      <img className="stk hero-17" draggable={false} src={img("st-torii.webp")} alt="" />
      <img className="stk hero-18" draggable={false} src={img("st-suitcase.webp")} alt="" />
      <p className="hero-19">ça se décolle&nbsp;!</p>
      </div>

      <div className="hero-20">
      <img className="only-l stk hero-21" draggable={false} src={img("pet-capybara.webp")} alt="Un capybara à lunettes de soleil" />
      <img className="hero-22" draggable={false} src={img("m-woman.webp")} alt="Personnage aux longs cheveux bruns" />
      <img className="stk hero-23" draggable={false} src={img("pet-bear.webp")} alt="Mochi, un ourson violet au nœud papillon" />
      <img className="hero-24" draggable={false} src={img("m-man.webp")} alt="Personnage aux cheveux bruns courts" />
      <img className="stk hero-25" draggable={false} src={img("pet-cat.webp")} alt="Un chat gris avec une couronne de fleurs" />
      </div>
      </header>

      {/* apporte */}
      <section id="apporte"><span id="vos-liens" className="anchor-alias" aria-hidden="true" /><div className="wrap">
      <div className="head"><h2>Un espace à vous pour chaque relation qui compte.</h2>
      <p className="lead">À des milliers de kilomètres ou à deux rues, Nearly vous aide à garder le lien et à l’entretenir. Chaque relation a son espace privé, avec ses outils, ses jeux et son compagnon.</p></div>
      <div className="posters">
      <article className="poster couple on"><img className="bg" draggable={false} src={img("affiche-couple.webp")} alt="Un couple se prend en photo dans un miroir de rue, au milieu des plantes" loading="lazy" /><img className="deco d1" draggable={false} src={img("emoji/coeur.webp")} alt="" loading="lazy" /><img className="deco d2" draggable={false} src={img("iso-calendar.webp")} alt="" loading="lazy" /><h3><button type="button" aria-expanded={true}>Couple</button></h3><div className="more"><div><p className="big">À deux, même quand un océan s’en mêle.</p><p>Le compte à rebours des retrouvailles, la question du jour et un mot glissé pour plus tard.</p><p className="who"><img src={img("alice.webp")} alt="" loading="lazy" /><img src={img("bob.webp")} alt="" loading="lazy" /><b>Vous deux, et personne d’autre</b></p></div></div></article>
      <article className="poster amis"><img className="bg" draggable={false} src={img("affiche-amis.webp")} alt="Un bras sort d’un van sur une route de montagne" loading="lazy" /><img className="deco d1" draggable={false} src={img("emoji/boule.webp")} alt="" loading="lazy" /><img className="deco d2" draggable={false} src={img("iso-arcade.webp")} alt="" loading="lazy" /><h3><button type="button" aria-expanded={false}>Amis</button></h3><div className="more"><div><p className="big">Toute la bande au même endroit.</p><p>Des jeux à plusieurs, les frais du week-end et les photos que personne n’ose poster ailleurs.</p><p className="who"><img src={img("maya.webp")} alt="" loading="lazy" /><img src={img("leo.webp")} alt="" loading="lazy" /><img src={img("camille.webp")} alt="" loading="lazy" /><b>Jusqu’à 10 personnes</b></p></div></div></article>
      <article className="poster famille"><img className="bg" draggable={false} src={img("affiche-famille.webp")} alt="Une grand-mère prend une photo avec un appareil jetable" loading="lazy" /><img className="deco d1" draggable={false} src={img("emoji/ballon.webp")} alt="" loading="lazy" /><img className="deco d2" draggable={false} src={img("iso-talk.webp")} alt="" loading="lazy" /><h3><button type="button" aria-expanded={false}>Famille</button></h3><div className="more"><div><p className="big">Le repas du dimanche, toute la semaine.</p><p>Les anniversaires, les nouvelles des uns et des autres et les petites préférences à ne pas oublier.</p><p className="who"><img src={img("sophie.webp")} alt="" loading="lazy" /><img src={img("camille.webp")} alt="" loading="lazy" /><img src={img("leo.webp")} alt="" loading="lazy" /><b>Jusqu’à 10 personnes</b></p></div></div></article>
      </div>
      <div className="why">
      <div><img src={img("iso-portraits.webp")} alt="" loading="lazy" /><div><h3>Un espace, ou plusieurs</h3><p>Un seul pour commencer, d’autres si vous voulez. Rien ne se mélange de l’un à l’autre.</p></div></div>
      <div><img src={img("iso-dice.webp")} alt="" loading="lazy" /><div><h3>Des outils et des jeux pour tous</h3><p>Questions, idées de sorties, dépenses à partager : de quoi se parler même les jours sans nouvelles.</p></div></div>
      <div><img src={img("route/cadeau.svg")} alt="" loading="lazy" /><div><h3>Une app qui grandit avec vous</h3><p>Quelques jeux au départ, puis une nouveauté à chaque niveau. Vous avez le temps de découvrir.</p></div></div>
      </div>
      </div></section>

      {/* niveaux */}
      <section id="niveaux" aria-label="Les niveaux"><div className="sky">
      <div className="way"><div className="climb"></div></div>
      <div className="lv">
      <div className="lv-copy"><h2>Chaque niveau<br />ouvre quelque chose.</h2>
      <p>Un message, une réponse, une partie : chaque geste fait gagner de l’XP à votre espace. À chaque palier, un outil ou un jeu s’ouvre. Et votre compagnon grandit en chemin.</p></div>
      <div className="lv-open" aria-live="polite"><p className="num">Niveau <b>1</b></p><div className="got"></div></div>
      <p className="note">Exemple pour un couple : l’ordre des jeux change un peu entre amis et en famille. Avec Premium, tout est ouvert dès le départ.</p>
      </div>
      <div className="ctl" role="group" aria-label="Parcourir les niveaux"><button className="prev" type="button" aria-label="Niveau précédent"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" /></svg></button><button className="play" type="button" aria-label="Mettre en pause"><svg viewBox="0 0 24 24"><path d="M9 6v12M15 6v12" /></svg></button><button className="next" type="button" aria-label="Niveau suivant"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" /></svg></button></div>
      <div className="bar"><span><svg width={26} height={26} viewBox="-15 -15 30 30" aria-hidden="true"><path className="fl s" transform="translate(0 1.4)" /><path className="fl t" /><path className="fl w" transform="scale(.5)" /></svg><b className="xp">0</b><i>/<em className="of">80</em> XP</i></span><span><img className="md" src={img("route/medaille-1.svg")} alt="" loading="lazy" /><b className="mn">1</b><i>/6 médailles</i></span></div>
      </div></section>

      {/* rituels */}
      <section className="rituels-1" id="rituels"><span id="experience" className="anchor-alias" aria-hidden="true" />
      <div className="rituels-2">
      <h2 className="rituels-3">Les petits riens font les grands liens.</h2>
      <p className="rituels-4">Une question, un plan à noter, un message pour plus tard. Quelques minutes par jour, chacun à son rythme.</p>
      <div className="g4 rituels-5">
      <div className="ob rituels-6"><img className="rituels-7" draggable={false} src={img("iso-jar.webp")} alt="" loading="lazy" /><h3 className="rituels-8">Questions</h3><p className="rituels-9">20 questions pour aller plus loin</p></div><div className="ob rituels-6"><img className="rituels-7" draggable={false} src={img("iso-hat.webp")} alt="" loading="lazy" /><h3 className="rituels-8">Activité surprise</h3><p className="rituels-9">Film, resto ou jeu</p></div><div className="ob rituels-6"><img className="rituels-7" draggable={false} src={img("iso-popcorn.webp")} alt="" loading="lazy" /><h3 className="rituels-8">Ciné match</h3><p className="rituels-9">Gardez ce que vous aimez tous</p></div><div className="ob rituels-6"><img className="rituels-7" draggable={false} src={img("iso-checklist.webp")} alt="" loading="lazy" /><h3 className="rituels-8">Bucket list</h3><p className="rituels-9">Ce que vous voulez vivre</p></div><div className="ob rituels-6"><img className="rituels-7" draggable={false} src={img("iso-hourglass.webp")} alt="" loading="lazy" /><h3 className="rituels-8">Capsules</h3><p className="rituels-9">Messages pour plus tard</p></div><div className="ob rituels-6"><img className="rituels-7" draggable={false} src={img("home-easel.webp")} alt="" loading="lazy" /><h3 className="rituels-8">Tableau partagé</h3><p className="rituels-9">Dessinez ensemble</p></div><div className="ob rituels-6"><img className="rituels-7" draggable={false} src={img("iso-camera.webp")} alt="" loading="lazy" /><h3 className="rituels-8">Moments</h3><p className="rituels-9">Une photo de chaque côté</p></div><div className="ob rituels-6"><img className="rituels-7" draggable={false} src={img("home-coins.webp")} alt="" loading="lazy" /><h3 className="rituels-8">Frais partagés</h3><p className="rituels-9">Qui rembourse qui</p></div>
      </div>
      </div>
      </section>

      {/* jeux */}
      <section className="jeux-1" id="jeux">
      <div className="rituels-2">
      <div className="jeux-2">
      <h2 className="jeux-3">Jouez ensemble,<br />même à 1 000 km.</h2>
      <div className="hero-5"><img className="jeux-4" draggable={false} src={img("iso-dice.webp")} alt="" loading="lazy" /><div><p className="jeux-5" aria-live="polite">À quoi on joue&nbsp;?</p><button className="ch jeux-6" type="button">Lancer les dés</button></div></div>
      </div>
      <div className="g5 jeux-7">
      <div className="ob jeux-8"><div><img className="jeux-9" draggable={false} src={img("iso-tictactoe.webp")} alt="" loading="lazy" /></div><h3 className="jeux-10">Morpion</h3><p className="jeux-11">Stratégie rapide</p></div><div className="ob jeux-8"><div><img className="jeux-9" draggable={false} src={img("iso-impostor.webp")} alt="" loading="lazy" /></div><h3 className="jeux-10">Imposteur</h3><p className="jeux-11">Un mot différent, un imposteur</p></div><div className="ob jeux-8"><div><img className="jeux-9" draggable={false} src={img("iso-drawguess.webp")} alt="" loading="lazy" /></div><h3 className="jeux-10">Devine le dessin</h3><p className="jeux-11">Dessine et devine</p></div><div className="ob jeux-8"><div><img className="jeux-9" draggable={false} src={img("iso-constellations.webp")} alt="" loading="lazy" /></div><h3 className="jeux-10">Constellations</h3><p className="jeux-11">Alignez 4 étoiles</p></div><div className="ob jeux-8"><div><img className="jeux-9" draggable={false} src={img("iso-wordchain.webp")} alt="" loading="lazy" /></div><h3 className="jeux-10">Chaîne de mots</h3><p className="jeux-11">Des mots, un chrono, 3 vies</p></div><div className="ob jeux-8"><div><img className="jeux-9" draggable={false} src={img("iso-rps.webp")} alt="" loading="lazy" /></div><h3 className="jeux-10">Pierre-Papier-Ciseaux</h3><p className="jeux-11">Duel instantané</p></div><div className="ob jeux-8"><div><img className="jeux-9" draggable={false} src={img("iso-guess.webp")} alt="" loading="lazy" /></div><h3 className="jeux-10">Devine ma réponse</h3><p className="jeux-11">Question complice</p></div><div className="ob jeux-8"><div><img className="jeux-9" draggable={false} src={img("iso-colorguess.webp")} alt="" loading="lazy" /></div><h3 className="jeux-10">Devine la couleur</h3><p className="jeux-11">Retrouvez-la de mémoire</p></div><div className="ob jeux-8"><div><img className="jeux-9" draggable={false} src={img("iso-colorphoto.webp")} alt="" loading="lazy" /></div><h3 className="jeux-10">Color Photo Date</h3><p className="jeux-11">9 photos, une couleur</p></div><div className="ob jeux-8"><div><img className="jeux-9" draggable={false} src={img("iso-stopchrono.webp")} alt="" loading="lazy" /></div><h3 className="jeux-10">Stop chrono</h3><p className="jeux-11">Arrêtez à la bonne seconde</p></div>
      </div>
      </div>
      </section>

      {/* carte */}
      <section className="carte-1" id="carte">
      <div className="carte-2">
      <div className="carte-3">
      <h2 className="jeux-3">Ils sont ici.</h2>
      <p className="carte-4">À la maison, au travail, à la boulangerie du coin ou de l’autre côté du monde. Chacun choisit de partager sa position, et elle reste dans votre espace.</p>
      <div className="carte-5">
      <p className="carte-6">Vos proches</p>
      <div className="carte-7"><img className="carte-8" draggable={false} src={img("camille.webp")} alt="" loading="lazy" /><p className="carte-9">Camille <span className="carte-10">En direct</span><br /><span className="carte-11">Maison, 9°</span></p><img className="carte-12" draggable={false} src={img("p-home.webp")} alt="" loading="lazy" /></div><div className="carte-7"><img className="carte-8" draggable={false} src={img("maya.webp")} alt="" loading="lazy" /><p className="carte-9">Maya <span className="carte-10">En direct</span><br /><span className="carte-11">Travail, 7°</span></p><img className="carte-12" draggable={false} src={img("p-work.webp")} alt="" loading="lazy" /></div><div className="carte-7"><img className="carte-8" draggable={false} src={img("leo.webp")} alt="" loading="lazy" /><p className="carte-9">Léo <span className="carte-10">En direct</span><br /><span className="carte-11">Boulangerie, 24°</span></p><img className="carte-12" draggable={false} src={img("p-croissant.webp")} alt="" loading="lazy" /></div>
      </div>
      </div>
      <div className="carte-13">
      <img className="carte-14" draggable={false} src={img("terre.webp")} alt="La Terre dessinée de l’app, avec quatre proches reliés entre eux" loading="lazy" />
      <svg className="carte-15" aria-hidden="true" viewBox="0 0 640 640"><g fill="none" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" strokeDasharray="1 12"><path d="M391 229.9L374.7 222.5L356.8 215.5L337.4 209.3L316.8 204.3L295.5 200.7L274.3 198.6L253.7 198.2L234.3 199.4L216.6 202.2L200.9 206.3L187.4 211.4L176.1 217.2" /><path d="M391 229.9L387.6 252.3L381.7 278.9L373.4 308.4L363 338.3L351.6 366.3L340.3 390.7" /><path d="M391 229.9L416.1 235.1L440.9 242.7L463.4 252.7L481.8 264.7L495.1 277.8L504 290.9" /></g></svg>
      <div className="pin carte-16"><div className="carte-17"><img className="carte-18" draggable={false} src={img("alice.webp")} alt="" loading="lazy" /></div><svg className="carte-19" aria-hidden="true" width={140} height={42} viewBox="0 0 140 42"><g textAnchor="middle" fontSize="21" strokeLinejoin="round"><text x="70" y="27" fill="#FFFFFF" stroke="#FFFFFF" strokeWidth="10">Alice</text><text x="70" y="27" fill="#17102B">Alice</text></g></svg></div><div className="pin carte-20"><div className="carte-17"><img className="carte-21" draggable={false} src={img("maya.webp")} alt="" loading="lazy" /></div><svg className="carte-19" aria-hidden="true" width={140} height={42} viewBox="0 0 140 42"><g textAnchor="middle" fontSize="21" strokeLinejoin="round"><text x="70" y="27" fill="#FFFFFF" stroke="#FFFFFF" strokeWidth="10">Maya</text><text x="70" y="27" fill="#17102B">Maya</text></g></svg></div><div className="pin carte-22"><div className="carte-17"><img className="carte-23" draggable={false} src={img("leo.webp")} alt="" loading="lazy" /></div><svg className="carte-19" aria-hidden="true" width={140} height={42} viewBox="0 0 140 42"><g textAnchor="middle" fontSize="21" strokeLinejoin="round"><text x="70" y="27" fill="#FFFFFF" stroke="#FFFFFF" strokeWidth="10">Léo</text><text x="70" y="27" fill="#17102B">Léo</text></g></svg></div><div className="pin carte-24"><div className="carte-17"><img className="carte-25" draggable={false} src={img("camille.webp")} alt="" loading="lazy" /></div><svg className="carte-19" aria-hidden="true" width={140} height={42} viewBox="0 0 140 42"><g textAnchor="middle" fontSize="21" strokeLinejoin="round"><text x="70" y="27" fill="#FFFFFF" stroke="#FFFFFF" strokeWidth="10">Camille</text><text x="70" y="27" fill="#17102B">Camille</text></g></svg></div>
      </div>
      </div>
      </section>

      {/* widgets */}
      <section className="track" id="widgets"><div className="stage" id="wstage"><canvas aria-hidden="true"></canvas>
      <div className="stage-in"><div className="copy"><h2>Vos proches,<br />sans ouvrir l’app.</h2><p>Posez vos widgets sur l’écran d’accueil : les jours avant les retrouvailles, la distance, la dernière photo de la bande, ou le dessin que quelqu’un vient de vous griffonner.</p><p className="wide"><b>Un pour votre couple, un pour vos amis, un pour la famille.</b></p></div>
      <div className="slot" role="img" aria-label="Un téléphone vu de trois quarts. Ses widgets Nearly se détachent de l’écran : 12 jours avant les retrouvailles, 5 833 km, la photo de la famille, le globe, un dessin et la photo de la bande."><img className="fallback" draggable={false} src={img("repli-widgets.webp")} alt="" loading="lazy" /></div></div></div></section>

      {/* reels */}
      <section id="reels"><div className="stage" id="rstage"><canvas aria-hidden="true"></canvas>
      <div className="stage-in rev"><div className="copy"><h2>Ce reel, vous allez vraiment le vivre.</h2><p>Une plage, un resto, une idée de sortie ? Depuis Instagram ou TikTok, touchez Partager, puis Nearly. Il se range là où il servira, au lieu de se perdre dans vos messages.</p><p><b>Où on les range ?</b></p><div className="shelves" role="group" aria-label="Choisir où ranger les reels"><button type="button" aria-pressed={true}>Lieux à découvrir</button><button type="button" aria-pressed={false}>Wishlist</button><button type="button" aria-pressed={false}>Bucket list</button><button type="button" aria-pressed={false}>À retenir</button></div></div>
      <div className="slot" role="img" aria-label="Des reels et des TikToks sortent d’un téléphone, puis sont aspirés par l’icône Nearly et rangés."><img className="fallback" draggable={false} src={img("repli-reels.webp")} alt="" loading="lazy" /></div></div></div></section>

      {/* dossiers */}
      <section className="dossiers-1" id="dossiers">
      <div className="dossiers-2">
      <div className="dossiers-3">
      <h2 className="dossiers-4">Un dossier par destination.</h2>
      <p className="dossiers-5">Vos reels, vos TikToks, vos liens et vos idées, réunis pays par pays et visibles par tout votre espace. Le timbre et l’autocollant se posent tout seuls.</p>
      </div>
      <div className="dossiers-6">
      <div className="ob jeux-8"><img className="dossiers-7" draggable={false} src={img("fold-bali.webp")} alt="Dossier Bali, avec un palmier et un timbre indonésien" loading="lazy" /><h3 className="dossiers-8">Bali</h3><p className="dossiers-9">3 trouvailles</p></div><div className="ob jeux-8"><img className="dossiers-7" draggable={false} src={img("fold-japon.webp")} alt="Dossier Japon, avec un torii et un timbre japonais" loading="lazy" /><h3 className="dossiers-8">Japon</h3><p className="dossiers-9">3 trouvailles</p></div><div className="ob jeux-8"><img className="dossiers-7" draggable={false} src={img("fold-nz.webp")} alt="Dossier Nouvelle-Zélande, avec une montagne et un timbre" loading="lazy" /><h3 className="dossiers-8">Nouvelle-Zélande</h3><p className="dossiers-9">3 trouvailles</p></div><div className="ob jeux-8"><img className="dossiers-7" draggable={false} src={img("fold-paris.webp")} alt="Dossier Paris, avec la tour Eiffel et un timbre français" loading="lazy" /><h3 className="dossiers-8">Paris</h3><p className="dossiers-9">3 trouvailles</p></div>
      </div>
      </div>
      </section>

      {/* mochi */}
      <section className="mochi-1" id="mochi">
      <div className="mochi-2">
      <div className="mochi-3">
      <h2 className="jeux-3">Choisissez votre<br />compagnon.</h2>
      <p className="mochi-4">Chaque espace a le sien, et vous vous en occupez à plusieurs : l’un le nourrit, l’autre l’habille. Des objectifs, jamais des obligations.</p>
      <div className="mochi-5" role="group" aria-label="Choisir un compagnon"><button className="ch mochi-6" type="button" aria-pressed={true}>Un capybara</button><button className="ch mochi-7" type="button" aria-pressed={false}>Un ourson</button><button className="ch mochi-7" type="button" aria-pressed={false}>Un chat</button><button className="ch mochi-7" type="button" aria-pressed={false}>Un lapin</button><button className="ch mochi-7" type="button" aria-pressed={false}>Un bouledogue</button></div>
      </div>
      <div className="mochi-8"><div><img className="mochi-9" draggable={false} src={img("pet-capybara.webp")} alt="Mochi en capybara à lunettes de soleil" loading="lazy" /></div></div>
      </div>
      </section>

      {/* nuit */}
      <section className="nuit-1" id="nuit"><span id="party-mode" className="anchor-alias" aria-hidden="true" /><span id="spicy" className="anchor-alias" aria-hidden="true" />
      <div className="rituels-2">
      <h2 className="nuit-2">Et quand la nuit tombe…</h2>
      <div className="nuit-3">
      <div className="nuit-4"><img className="nuit-5" draggable={false} src={img("stage-party.webp")} alt="Une piste de danse colorée sous une boule à facettes" loading="lazy" /><h3 className="nuit-6">Party</h3><p className="nuit-7">Des jeux pour lancer l’ambiance, un coffre pour les photos et des comptes faciles à partager.</p><p className="nuit-8">Entre amis, 18+. Inclus dans Premium.</p></div>
      <div className="nuit-9"><img className="nuit-10" draggable={false} src={img("stage-spicy.webp")} alt="Trois bougies allumées sur un plateau rouge" loading="lazy" /><h3 className="nuit-6">Spicy</h3><p className="nuit-11">Un espace intime qui s’ouvre quand vous êtes tous les deux d’accord. Le droit de passer, toujours.</p><p className="nuit-8">À deux, 18+. Inclus dans Premium.</p></div>
      </div>
      </div>
      </section>

      {/* securite */}
      <section id="securite"><div className="vault-in"><h2 aria-label="Ce qui se passe dans Spicy ou Party y reste."><span aria-hidden="true">Ce qui se passe dans <span className="mode">Spicy</span> reste dans <span className="mode">Spicy</span>.</span></h2>
      <button id="vault" type="button" aria-label="Rejouer : le dossier Spicy puis le dossier Party s’ouvrent, leur contenu devient illisible, puis un cadenas les ferme"><canvas aria-hidden="true"></canvas></button>
      <div className="modes" role="group" aria-label="Choisir le dossier à ouvrir"><button type="button" aria-pressed={true}>Ouvrir Spicy</button><button type="button" aria-pressed={false}>Ouvrir Party</button></div>
      <dl>
      <div><dt>Échanges chiffrés</dt><dd>Vos conversations et vos photos privées sont chiffrées.</dd></div>
      <div><dt>Espaces distincts</dt><dd>Famille, amis et couple gardent chacun leurs souvenirs.</dd></div>
      <div><dt>Coffres verrouillés</dt><dd>Dans Party et Spicy, les photos s’affichent après déverrouillage.</dd></div>
      <div><dt>Captures protégées</dt><dd>Dans Party et Spicy, sur les mobiles compatibles.</dd></div>
      </dl><a className="ch" href={sitePath("/confidentialite/")}>Lire la politique de confidentialité</a></div></section>

      {/* outils */}
      <section className="nuit-1" id="outils"><span id="tester-un-jeu" className="anchor-alias" aria-hidden="true" />
      <div className="outils-1">
      <div className="outils-2"><h2 className="outils-3">Essayez tout de suite, sans compte.</h2><p className="outils-4" id="blog">Et pour la distance, les retrouvailles et le quotidien, il y a <a className="outils-5" href={sitePath("/blog/")}>le journal Nearly</a>.</p></div>
      <div className="outils-6">
      <a className="ch ob outils-7" href={sitePath("/questions-couple/")}><img className="outils-8" draggable={false} src={img("iso-talk.webp")} alt="" loading="lazy" /><span className="outils-9">Questions de couple<br /><span className="outils-10">Une conversation à lancer ce soir</span></span><svg className="outils-11" aria-hidden="true" width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="#6A2CF5" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><path d="M9 4l8 8-8 8" /></svg></a><a className="ch ob outils-7" href={sitePath("/devine-la-couleur/")}><img className="outils-8" draggable={false} src={img("iso-colorguess.webp")} alt="" loading="lazy" /><span className="outils-9">Devine la couleur<br /><span className="outils-10">Le jeu de mémoire de l’app</span></span><svg className="outils-11" aria-hidden="true" width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="#6A2CF5" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><path d="M9 4l8 8-8 8" /></svg></a><a className="ch ob outils-7" href={sitePath("/test-langage-amour/")}><img className="outils-8" draggable={false} src={img("o-heart.webp")} alt="" loading="lazy" /><span className="outils-9">Test des langages de l’amour<br /><span className="outils-10">Pour mieux se comprendre</span></span><svg className="outils-11" aria-hidden="true" width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="#6A2CF5" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><path d="M9 4l8 8-8 8" /></svg></a><a className="ch ob outils-7" href={sitePath("/calculateur-remboursement/")}><img className="outils-8" draggable={false} src={img("home-coins.webp")} alt="" loading="lazy" /><span className="outils-9">Calculateur de remboursement<br /><span className="outils-10">Qui doit combien à qui</span></span><svg className="outils-11" aria-hidden="true" width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="#6A2CF5" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><path d="M9 4l8 8-8 8" /></svg></a>
      </div>
      </div>
      </section>

      <section id="faq">
        <div className="faq-in">
          <h2>Vos questions.</h2>
          <div>
            {faqs.map(faq => <details key={faq.question}><summary>{faq.question}<span className="plus" aria-hidden="true">+</span></summary><p>{faq.answer}</p></details>)}
          </div>
        </div>
      </section>

      <section id="liste-attente" aria-labelledby="liste-attente-titre">
        <span id="telecharger" className="anchor-alias" aria-hidden="true" />
        <div className="join">
          <div className="join-copy">
            <h2 id="liste-attente-titre">Bientôt sur iPhone.</h2>
            <p>Nearly est déjà sur <a href={playStoreUrl} target="_blank" rel="noopener noreferrer">Google Play</a>. Laissez votre e-mail, on vous écrit le jour de la sortie.</p>
            <img src={img("m-conf.webp")} alt="Personnage qui fait la fête sous les confettis" loading="lazy" draggable={false} />
          </div>
          <WaitlistForm />
        </div>
      </section>

      <SiteFooter />
      <HomeMotion base={sitePath("/accueil/js/page.js")} />
    </main>
  );
}
