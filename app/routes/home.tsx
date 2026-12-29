import { useState } from "react";
import { Link } from "react-router";
import { TradeExamplesGrid } from "~/components/TradeExamplesGrid";
import { formatSetupPrice, homeValuePropLine, offerPlans } from "~/data/offers";
import { BRAND_NAME } from "~/lib/brand";
import { UX_LABELS } from "~/lib/configurator/bridge";
import { publicUrl } from "~/lib/publicUrl";

/** Visuels métier existants (chemins réels sous public/img/). */
const HERO_IMAGES = {
  main: publicUrl("img/boulanger/avance/01-hero.jpg"),
  secondary: publicUrl("img/coiffure/essentiel/01-hero.jpg"),
} as const;

export const meta = () => [
  { title: `${BRAND_NAME} — Soyez trouvé, montrez votre travail` },
];

const journey = [
  {
    title: "Vous voyez votre futur site",
    text: "Vous choisissez votre métier, votre formule, votre nom et votre ville. L’aperçu change tout de suite.",
  },
  {
    title: "Je crée le site avec vous",
    text: "On échange sur vos photos, vos textes et votre zone. Vous suivez l’avancement sans devenir webmaster.",
  },
  {
    title: "Vos clients peuvent vous joindre",
    text: "Je vous aide à publier le site chez l’hébergeur que vous avez choisi. Vos clients peuvent alors vous appeler.",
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
            <p className="eyebrow">Sites internet pour artisans</p>
            <h1>Soyez trouvé. Montrez votre travail. Soyez appelé.</h1>
            <p className="hero-subtitle">
              Quand quelqu’un cherche votre métier et votre ville, votre site répond : ce que vous
              faites, où vous intervenez, et comment vous joindre.
            </p>
            <p className="hero-value-prop">{valueProp}</p>
            <div className="hero-actions">
              <Link to="/configurateur" className="btn btn-primary">
                Personnaliser mon futur site
              </Link>
              <a href="#personnaliser" className="btn btn-outline">
                Voir un exemple de mon métier
              </a>
            </div>
          </div>
          <div className="marketing-hero__media" aria-hidden>
            {bothBroken ? (
              <div className="marketing-hero__fallback">Exemple de vitrine artisan</div>
            ) : (
              <>
                <img
                  className={`marketing-hero__photo-main${mainBroken ? " is-broken" : ""}`}
                  src={HERO_IMAGES.main}
                  alt=""
                  width={720}
                  height={900}
                  decoding="async"
                  fetchPriority="high"
                  onError={() => setMainBroken(true)}
                />
                <img
                  className={`marketing-hero__photo-secondary${secondaryBroken ? " is-broken" : ""}`}
                  src={HERO_IMAGES.secondary}
                  alt=""
                  width={480}
                  height={384}
                  decoding="async"
                  onError={() => setSecondaryBroken(true)}
                />
              </>
            )}
          </div>
        </div>
      </section>

      <section className="section" id="personnaliser" aria-labelledby="exemples-heading">
        <div className="container">
          <p className="eyebrow">Exemples par métier</p>
          <h2 id="exemples-heading">Voyez ce que ça donne pour votre activité.</h2>
          <p className="lead section-lead">
            Choisissez votre métier. Vous verrez un exemple, puis vous pourrez y mettre votre nom
            et votre ville.
          </p>
          <TradeExamplesGrid />
          <p className="text-muted" style={{ marginTop: "1.25rem" }}>
            Votre métier n’est pas dans la liste ?{" "}
            <Link to="/contact">Écrivez-moi, je l’adapte.</Link>
          </p>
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

      <section className="section real-work" aria-labelledby="real-work-heading">
        <div className="container real-work__grid">
          <div className="real-work__photos">
            <img
              className="real-work__photo-main"
              src={publicUrl("img/realisations/lucie-creations/plateau-detail.jpg")}
              alt="Bracelets Lucie Créations présentés à l’atelier"
              width={900}
              height={900}
              loading="lazy"
              decoding="async"
            />
            <img
              className="real-work__photo-side"
              src={publicUrl("img/realisations/lucie-creations/7-chakras-6mm.jpg")}
              alt="Bracelet 7 chakras Lucie Créations"
              width={600}
              height={600}
              loading="lazy"
              decoding="async"
            />
          </div>
          <div>
            <p className="eyebrow">Réalisation réelle</p>
            <h2 id="real-work-heading">Lucie Créations, créatrice de bracelets.</h2>
            <p className="lead section-lead">
              Un vrai site, pour une vraie activité : collection de bracelets en pierres
              naturelles, prix affichés, fiches claires et commande par message. C’est le
              même travail que je propose aux artisans.
            </p>
            <ul className="real-work__points">
              <li>19 bracelets présentés avec photo et prix</li>
              <li>Parcours simple : choisir, écrire, recevoir</li>
              <li>Lisible sur téléphone, pensé pour vendre</li>
            </ul>
            <div className="hero-actions">
              <a
                className="btn btn-primary"
                href="https://luciecreations60.github.io/site-bijoux/"
                target="_blank"
                rel="noreferrer"
              >
                Voir le site Lucie Créations
              </a>
              <Link to="/contact" className="btn btn-outline">
                Je veux un site comme celui-ci
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="offres" style={{ background: "var(--surface)" }}>
        <div className="container">
          <p className="eyebrow">Les offres</p>
          <h2>Trois prix de création. Vous choisissez jusqu’où aller.</h2>
          <p className="text-muted section-lead">
            Le montant affiché est le prix de création. Le devis détaillé suit après un échange.
          </p>
          <div className="grid grid-3 offer-grid">
            {offerPlans.map((plan) => (
              <article
                key={plan.tier}
                className={`offer-card${plan.tier === "avance" ? " offer-card--featured" : ""}`}
              >
                {plan.tier === "avance" && <span className="offer-chip">Recommandée</span>}
                <h3>{plan.name}</h3>
                <p className="text-muted" style={{ margin: 0 }}>
                  {plan.tagline}
                </p>
                <p className="offer-price">
                  <span className="offer-price__label">Création</span>
                  {formatSetupPrice(plan.setupPrice)}
                </p>
                <ul>
                  {plan.highlights.slice(0, 4).map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
                <Link
                  to={`/configurateur?formule=${plan.tier}&parcours=formula`}
                  className="btn btn-ghost"
                >
                  Personnaliser
                </Link>
              </article>
            ))}
          </div>
          <p className="commercial-footnote text-muted">
            L’hébergement et le nom de domaine restent chez votre fournisseur : je vous aide à
            les brancher. La maintenance est facultative.{" "}
            <Link to="/offres">Voir le détail des frais →</Link>
          </p>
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

      <section className="section journey-section" aria-labelledby="journey-heading">
        <div className="container">
          <p className="eyebrow">Le parcours</p>
          <h2 id="journey-heading">Trois étapes, du premier aperçu aux premiers appels.</h2>
          <p className="lead section-lead">
            Vous avancez à votre rythme. Je m’occupe de la technique.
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

      <section className="section section--tight trust-band" aria-labelledby="trust-heading">
        <div className="container">
          <p className="eyebrow">Accompagnement</p>
          <h2 id="trust-heading">Vous n’avez pas à devenir webmaster.</h2>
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
