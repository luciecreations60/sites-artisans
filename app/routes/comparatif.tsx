import { Link } from "react-router";
import { TermHint, TERM_TIPS } from "~/components/TermHint";
import {
  commercialNotes,
  comparisonFeatures,
  DELIVERY_DELAY_NOTE,
  formatSetupPrice,
  offerPlans,
  VAT_FRANCHISE_NOTE,
} from "~/data/offers";

export const meta = () => [{ title: "Comparatif — Site AZ" }];

const LABEL_HINTS: Record<string, { tip: string; display?: string }> = {
  "Design & direction artistique": {
    tip: TERM_TIPS.directionArtistique,
    display: "Design & direction artistique",
  },
  "Estimateur en ligne": {
    tip: TERM_TIPS.estimateur,
  },
  "Pour apparaître sur Google près de chez vous": {
    tip: TERM_TIPS.referencementLocal,
  },
  "Nom de domaine*": {
    tip: TERM_TIPS.nomDeDomaine,
  },
  "Hébergement*": {
    tip: TERM_TIPS.hebergement,
  },
  "Accompagnement rédaction": {
    tip: TERM_TIPS.storytelling,
  },
};

function cell(value: boolean | string) {
  if (value === true) return "Oui";
  if (value === false) return "Non";
  if (typeof value === "string" && value.includes("*")) {
    const parts = value.split("*");
    return (
      <>
        {parts[0]}
        <a href="#a-votre-charge" className="compare-footnote-ref" title="Voir la note en bas de page">
          *
        </a>
        {parts.slice(1).join("*")}
      </>
    );
  }
  if (typeof value === "string" && value.includes("HT")) {
    return (
      <>
        {value.replace(/\s*HT/, "")}{" "}
        <TermHint tip={TERM_TIPS.ht}>HT</TermHint>
      </>
    );
  }
  if (typeof value === "string" && value.includes("storytelling")) {
    return (
      <>
        Textes + <TermHint tip={TERM_TIPS.storytelling}>storytelling</TermHint>
      </>
    );
  }
  return value;
}

function rowLabel(label: string) {
  const hint = LABEL_HINTS[label];
  if (!hint) return cell(label);
  return <TermHint tip={hint.tip}>{hint.display ?? label}</TermHint>;
}

export default function Comparatif() {
  return (
    <section className="section">
      <div className="container">
        <h1>Comparatif des formules</h1>
        <p className="lead section-lead">
          Vue d’ensemble pour choisir la formule adaptée à votre activité — sans liste
          interminable.
        </p>

        <div className="compare-prices" aria-label="Prix de départ">
          {offerPlans.map((plan) => (
            <div key={plan.tier} className="compare-prices__item">
              <span className="compare-prices__name">{plan.name}</span>
              <span className="compare-prices__amount">
                {formatSetupPrice(plan.setupPrice)}
              </span>
              <span className="compare-prices__hint">création · {commercialNotes.priceNetNote}</span>
            </div>
          ))}
        </div>
        <p className="offer-vat-note text-muted">
          <TermHint tip={TERM_TIPS.tvaFranchise}>{VAT_FRANCHISE_NOTE}</TermHint>
        </p>

        <div className="compare-scroll">
          <table className="compare-table">
            <thead>
              <tr>
                <th scope="col">Fonctionnalité</th>
                <th scope="col">Essentiel</th>
                <th scope="col">Avancé</th>
                <th scope="col">Pro</th>
              </tr>
            </thead>
            <tbody>
              {comparisonFeatures.map((row) => (
                <tr key={row.label}>
                  <th scope="row">{rowLabel(row.label)}</th>
                  <td>{cell(row.essentiel)}</td>
                  <td>{cell(row.avance)}</td>
                  <td>{cell(row.pro)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="commercial-footnote text-muted" id="a-votre-charge">
          {commercialNotes.atYourChargeFootnote}
        </p>
        <p className="commercial-footnote text-muted" id="delais">
          {DELIVERY_DELAY_NOTE}
        </p>
        <p className="commercial-footnote text-muted">
          {commercialNotes.hosting}
        </p>
        <p className="commercial-footnote text-muted">
          {commercialNotes.maintenance} {commercialNotes.thirdParty}
        </p>
        <p style={{ marginTop: "1.25rem" }}>
          <Link to="/offres">Voir le détail des offres →</Link>
        </p>
      </div>
    </section>
  );
}
