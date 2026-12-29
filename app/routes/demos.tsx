import { Link } from "react-router";
import { TradeExamplesGrid } from "~/components/TradeExamplesGrid";
import { UX_LABELS } from "~/lib/configurator/bridge";
import { publicUrl } from "~/lib/publicUrl";

export const meta = () => [{ title: "Exemples — Site AZ" }];

export default function Demos() {
  return (
    <>
      <section className="section section--tight">
        <div className="container">
          <p className="eyebrow">{UX_LABELS.gallery}</p>
          <h1>Voyez ce que ça donne pour votre métier.</h1>
          <p className="lead">
            Choisissez votre activité, ouvrez un exemple. Ensuite vous pourrez le personnaliser.
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <TradeExamplesGrid />

          <div className="hero-actions" style={{ marginTop: "2.5rem", justifyContent: "center" }}>
            <Link to="/configurateur" className="btn btn-primary">
              C’est mon métier — {UX_LABELS.personalizeMine}
            </Link>
          </div>
        </div>
      </section>

      <section className="section real-work" aria-labelledby="demos-real-work-heading">
        <div className="container real-work__grid">
          <div className="real-work__photos">
            <img
              className="real-work__photo-main"
              src={publicUrl("img/realisations/lucie-creations/plateau-creation.jpg")}
              alt="Plateau de création Lucie Créations"
              width={900}
              height={700}
              loading="lazy"
              decoding="async"
            />
            <img
              className="real-work__photo-side"
              src={publicUrl("img/realisations/lucie-creations/labradorite-pierre-de-lune-6mm.jpg")}
              alt="Bracelet labradorite et pierre de lune"
              width={600}
              height={600}
              loading="lazy"
              decoding="async"
            />
          </div>
          <div>
            <p className="eyebrow">Hors catalogue démo</p>
            <h2 id="demos-real-work-heading">Un site déjà en ligne : Lucie Créations.</h2>
            <p className="lead section-lead">
              Créatrice de bracelets, j’ai construit cette vitrine pour montrer les pièces,
              les prix et le moyen de commander. Vous pouvez l’ouvrir comme un client le ferait.
            </p>
            <div className="hero-actions">
              <a
                className="btn btn-primary"
                href="https://luciecreations60.github.io/site-bijoux/"
                target="_blank"
                rel="noreferrer"
              >
                Ouvrir la vitrine bracelets
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
