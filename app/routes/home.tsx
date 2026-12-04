import { useState } from "react";
import { Link } from "react-router";
import { OptimizedImage } from "~/components/OptimizedImage";
import { PricingBreakdownCards } from "~/components/PricingBreakdownCards";
import { TermHint, TERM_TIPS } from "~/components/TermHint";
import { TradeExamplesGrid } from "~/components/TradeExamplesGrid";
import {
  commercialNotes,
  formatSetupPrice,
  homeValuePropLine,
  offerPlans,
  VAT_FRANCHISE_NOTE,
} from "~/data/offers";
import { BRAND_NAME, BRAND_PHONE } from "~/lib/brand";
import { UX_LABELS } from "~/lib/configurator/bridge";
import { buildWebpSrcSet, defaultSizesForRole, toWebpSrc } from "~/lib/responsiveImage";
import { publicUrl } from "~/lib/publicUrl";

/** Visuels métier existants (chemins réels sous public/img/). */
const HERO_IMAGES = {
  main: publicUrl("img/plombier/essentiel/01-hero.jpg"),
  secondary: publicUrl("img/plombier/essentiel/02-about.jpg"),
} as const;

const HERO_SIZES = defaultSizesForRole("hero");
const HERO_WEBP_SRCSET = buildWebpSrcSet(HERO_IMAGES.main);

export const links = () => [
  {
    rel: "preload",
    as: "image",
    href: toWebpSrc(HERO_IMAGES.main),
    type: "image/webp",
    imageSrcSet: HERO_WEBP_SRCSET,
    imageSizes: HERO_SIZES,
  },
];

export const meta = () => [
  { title: `${BRAND_NAME} — Sites simples pour artisans` },
];

const problems = [
  "Un site ancien… ou pas de site du tout",
  "Une présence limitée sur les réseaux sociaux",
  "Introuvable sur Google",
  "De belles réalisations qui restent dans le téléphone",
  "Des informations que vos clients ne trouvent pas",
  "Un site illisible sur mobile",
];

const solutions = [
  { title: "Professionnel", text: "Une image à la hauteur de votre savoir-faire." },
  { title: "Lisible sur téléphone", text: "Là où vos clients vous cherchent vraiment." },
  { title: "Clair", text: "Services, réalisations, coordonnées : tout se trouve vite." },
  { title: "Rapide", text: "Un site qui s’affiche vite, même avec une connexion moyenne." },
  { title: "À votre image", text: "Pas de modèle générique : un site qui ressemble à votre entreprise." },
  { title: "Pensé pour le contact", text: "Appel, message ou devis : vos clients savent quoi faire." },
];

const journey = [
  {
    title: "Personnalisez votre futur site",
    text: "Choisissez votre métier et votre formule, ajustez nom, ville et style. L’aperçu évolue tout de suite.",
  },
  {
    title: "Échangeons sur votre projet",
    text: "Nous validons ensemble les derniers détails et les prestations sélectionnées.",
  },
  {
    title: "Suivez la création",
    text: "Votre site est adapté, puis vous pouvez le consulter et demander les ajustements prévus dans votre formule.",
  },
  {
    title: "Choisissez hébergement et nom de domaine",
    text: "Vous souscrivez l’hébergement et le nom de domaine chez le fournisseur de votre choix (souvent OVH). Je vous accompagne pas à pas pour l’ouverture du compte et le paramétrage.",
  },
  {
    title: "Votre site est en ligne",
    text: "Je publie le site sur votre hébergement et je reste disponible pour les premiers réglages.",
  },
];

const trustPoints = [
  {
    title: "Vous n’avez pas besoin d’être à l’aise avec l’informatique.",
    text: "Vous décrivez votre activité ; je m’occupe de la technique, de la structure du site et des réglages. Les échanges restent en français clair, sans jargon.",
  },
  {
    title: "Vous parlez toujours à la même personne.",
    text: "Du premier contact à la mise en ligne, c’est moi qui suis votre dossier. Vous savez à qui écrire, et vos demandes ne se perdent pas dans un standard.",
  },
];

export default function Home() {
  const valueProp = homeValuePropLine();
  const [mainBroken, setMainBroken] = useState(false);
  const [secondaryBroken, setSecondaryBroken] = useState(false);
  const bothBroken = mainBroken && secondaryBroken;

  return (
    <>
      <section className="marketing-hero">
        <div className="marketing-hero__bg" aria-hidden />
        <div className="container marketing-hero__grid hero-fade">
          <div className="marketing-hero__copy">
            <p className="eyebrow">Création de sites — artisans & petites entreprises</p>
            <h1>Votre savoir-faire mérite d’être visible.</h1>
            <p className="hero-subtitle">
              Vous êtes excellent dans votre métier. Votre site internet doit l’être aussi.
            </p>
            <p className="lead marketing-hero__lead">
              Créez un site professionnel qui vous ressemble, mettez en valeur vos réalisations et
              permettez à vos futurs clients de vous contacter facilement.
            </p>
            <p className="hero-value-prop">{valueProp}</p>
            <div className="hero-actions">
              <Link to="/configurateur" className="btn btn-primary">
                {UX_LABELS.personalizeMine}
              </Link>
              <Link to="/offres" className="btn btn-outline">
                Découvrir les offres
              </Link>
            </div>
          </div>
          <div className="marketing-hero__media">
            {bothBroken ? (
              <div className="marketing-hero__fallback">Exemple de vitrine artisan</div>
            ) : (
              <>
                <OptimizedImage
                  className={`marketing-hero__photo-main${mainBroken ? " is-broken" : ""}`}
                  src={HERO_IMAGES.main}
                  alt="Site AZ — accueil : exemple de vitrine artisan"
                  width={720}
                  height={900}
                  role="hero"
                  loading="eager"
                  fetchPriority="high"
                  onError={() => setMainBroken(true)}
                />
                <OptimizedImage
                  className={`marketing-hero__photo-secondary${secondaryBroken ? " is-broken" : ""}`}
                  src={HERO_IMAGES.secondary}
                  alt="Site AZ — détail d’une réalisation artisan"
                  width={480}
                  height={384}
                  role="card"
                  loading="lazy"
                  fetchPriority="low"
                  onError={() => setSecondaryBroken(true)}
                />
              </>
            )}
          </div>
        </div>
      </section>

      <section className="section section--tight trust-band" aria-labelledby="trust-heading">
        <div className="container">
          <p className="eyebrow">Accompagnement</p>
          <h2 id="trust-heading">Un suivi simple, pensé pour votre quotidien.</h2>
          <p className="lead section-lead">
            L’objectif : un site qui vous aide à être contacté, sans vous transformer en
            webmaster.
          </p>
          <div className="trust-grid">
            {trustPoints.map((item) => (
              <article key={item.title} className="trust-card">
                <h3>{item.title}</h3>
                <p className="text-muted">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        className="section trade-examples-section"
        id="personnaliser"
        aria-labelledby="exemples-heading"
      >
        <div className="container">
          <p className="eyebrow">Exemples par métier</p>
          <h2 id="exemples-heading">Voyez ce que ça donne pour votre activité.</h2>
          <p className="lead section-lead">
            Un exemple fixe par métier et par formule. Ensuite, personnalisez votre site en direct
            : nom, ville, couleurs, options.
          </p>
          <TradeExamplesGrid />
          <div className="hero-actions" style={{ marginTop: "2rem", justifyContent: "center" }}>
            <Link to="/configurateur" className="btn btn-primary">
              {UX_LABELS.personalizeMine}
            </Link>
            <Link to="/demos" className="btn btn-outline">
              Tous les exemples
            </Link>
          </div>
        </div>
      </section>

      <section className="band-dark">
        <div className="container">
          <p className="eyebrow eyebrow--light">Le constat</p>
          <h2>Ça vous parle ?</h2>
          <p className="text-muted section-lead">
            Beaucoup d’artisans font très bien leur métier — mais leur présence en ligne ne le
            montre pas.
          </p>
          <div className="problem-grid">
            {problems.map((item) => (
              <div key={item} className="problem-card">
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="solution-panel">
            <p className="eyebrow">La solution</p>
            <h2>Un site à votre image, sans vous compliquer la vie.</h2>
            <p className="text-muted section-lead">
              Des sites pensés pour votre métier et pour vos clients : clairs, rassurants, et
              faciles à utiliser au quotidien.
            </p>
            <div className="solution-grid">
              {solutions.map((item) => (
                <div key={item.title}>
                  <h3>{item.title}</h3>
                  <p className="text-muted" style={{ margin: 0 }}>
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section journey-section" aria-labelledby="journey-heading">
        <div className="container">
          <p className="eyebrow">Le parcours</p>
          <h2 id="journey-heading">Du premier aperçu à la mise en ligne.</h2>
          <p className="lead section-lead">
            Vous avancez à votre rythme : aperçu, échange, création, souscription de
            l’hébergement avec mon accompagnement, puis mise en ligne.
          </p>
          <ol className="journey-grid">
            {journey.map((step, index) => (
              <li key={step.title} className="journey-card">
                <span className="journey-card__num" aria-hidden>
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3>{step.title}</h3>
                <p className="text-muted">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" id="offres" style={{ background: "var(--surface)" }}>
        <div className="container">
          <p className="eyebrow">Les offres</p>
          <h2>Trois formules de création, une même exigence.</h2>
          <p className="text-muted section-lead">
            Prix de départ pour les artisans et petites entreprises. L’hébergement n’est pas inclus ;
            la maintenance reste facultative.
          </p>
          <div className="grid grid-3 offer-grid">
            {offerPlans.map((plan) => (
              <article
                key={plan.tier}
                className={`offer-card${plan.tier === "avance" ? " offer-card--featured" : ""}`}
              >
                {plan.tier === "avance" && <span className="offer-chip">Le plus choisi</span>}
                <h3>{plan.name}</h3>
                <p className="text-muted" style={{ margin: 0 }}>
                  {plan.tagline}
                </p>
                <p className="offer-price">
                  <span className="offer-price__label">Création</span>
                  {formatSetupPrice(plan.setupPrice)}
                </p>
                <p className="offer-price__net text-muted">{commercialNotes.priceNetNote}</p>
                <ul>
                  {plan.highlights.slice(0, 4).map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
                <Link
                  to={`/configurateur?formule=${plan.tier}&parcours=formula`}
                  className="btn btn-ghost"
                >
                  Voir l’exemple {plan.name}
                </Link>
              </article>
            ))}
          </div>
          <p className="offer-vat-note text-muted">
            <TermHint tip={TERM_TIPS.tvaFranchise}>{VAT_FRANCHISE_NOTE}</TermHint>
          </p>
          <PricingBreakdownCards />
          <div className="hero-actions">
            <Link to="/offres" className="btn btn-outline">
              Voir le détail des offres
            </Link>
            <Link to="/comparatif" className="btn btn-ghost">
              Comparer les formules
            </Link>
          </div>
        </div>
      </section>

      <section className="section about-me" aria-labelledby="about-me-heading">
        <div className="container about-me__grid">
          <div className="about-me__photo">
            <OptimizedImage
              className="about-me__img"
              src={publicUrl("img/brand/lucie-placeholder.jpg")}
              alt="Portrait provisoire — à remplacer par une photo de Lucie Germain"
              width={720}
              height={900}
              loading="lazy"
            />
          </div>
          <div>
            <p className="eyebrow">Qui suis-je</p>
            <h2 id="about-me-heading">Lucie Germain</h2>
            <p className="lead">
              Je crée des sites simples et élégants pour les artisans et petites entreprises de
              l’Oise (autour de Chantilly) — et aussi à distance partout en France. Mon objectif :
              que votre savoir-faire soit visible en ligne, sans jargon ni usine à gaz. Vous me
              parlez de votre métier ; je m’occupe du reste, de l’aperçu à la mise en ligne.
            </p>
            <p className="text-muted">
              Téléphone :{" "}
              {BRAND_PHONE.startsWith("[") ? (
                <span>{BRAND_PHONE}</span>
              ) : (
                <a href={`tel:${BRAND_PHONE.replace(/\s/g, "")}`}>{BRAND_PHONE}</a>
              )}
            </p>
            <div className="hero-actions">
              <Link to="/contact" className="btn btn-outline">
                Me contacter
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container cta-band">
          <div>
            <p className="eyebrow">Prochaine étape</p>
            <h2>Parlons de votre projet.</h2>
            <p className="lead section-lead" style={{ marginBottom: 0 }}>
              Un message suffit pour démarrer. Je vous réponds sous 24 à 48 h, sans engagement.
            </p>
          </div>
          <div className="hero-actions" style={{ marginTop: 0 }}>
            <Link to="/contact" className="btn btn-primary">
              Parlons de votre projet
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
