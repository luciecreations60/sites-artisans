import { Link } from "react-router";
import { PricingBreakdownCards } from "~/components/PricingBreakdownCards";
import { TermHint, TERM_TIPS } from "~/components/TermHint";
import {
  commercialNotes,
  formatSetupPrice,
  offerPlans,
  VAT_FRANCHISE_NOTE,
} from "~/data/offers";
import { UX_LABELS } from "~/lib/configurator/bridge";

export const meta = () => [{ title: "Offres — Site AZ" }];

export default function Offres() {
  return (
    <section className="section">
      <div className="container">
        <p className="eyebrow">Les formules</p>
        <h1>Trois offres, une même exigence.</h1>
        <p className="lead">
          Prix de départ pour les artisans et petites entreprises. Chaque projet est ajusté après
          un premier échange — sans abonnement mensuel obligatoire.
        </p>
        <div className="grid grid-3 offer-grid">
          {offerPlans.map((plan) => (
            <article
              key={plan.tier}
              className={`offer-card${plan.tier === "avance" ? " offer-card--featured" : ""}`}
            >
              {plan.tier === "avance" && <span className="offer-chip">Le plus choisi</span>}
              <h2 style={{ fontSize: "1.75rem" }}>{plan.name}</h2>
              <p className="text-muted" style={{ margin: 0 }}>
                {plan.tagline}
              </p>
              <p className="offer-price">
                <span className="offer-price__label">Création</span>
                {formatSetupPrice(plan.setupPrice)}
              </p>
              <p className="offer-price__net text-muted">{commercialNotes.priceNetNote}</p>
              <ul>
                {plan.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
              <div className="hero-actions" style={{ marginTop: "auto" }}>
                <Link
                  to={`/configurateur?formule=${plan.tier}&parcours=formula`}
                  className="btn btn-primary"
                >
                  Voir l’exemple {plan.name}
                </Link>
                <Link to="/configurateur" className="btn btn-ghost">
                  {UX_LABELS.personalizeMine}
                </Link>
              </div>
            </article>
          ))}
        </div>
        <p className="offer-vat-note text-muted">
          <TermHint tip={TERM_TIPS.tvaFranchise}>{VAT_FRANCHISE_NOTE}</TermHint>
        </p>

        <PricingBreakdownCards />
        <p className="commercial-footnote text-muted">{commercialNotes.printExtras}</p>

        <p className="text-muted" style={{ marginTop: "2.5rem" }}>
          Besoin du détail ligne à ligne ?{" "}
          <Link to="/comparatif">Comparer les formules en détail →</Link>
        </p>
      </div>
    </section>
  );
}
