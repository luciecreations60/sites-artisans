import { TermHint, TERM_TIPS } from "~/components/TermHint";
import { commercialNotes } from "~/data/offers";

export function PricingBreakdownCards() {
  return (
    <aside className="pricing-cards" aria-label="Ce qui est compris et ce qui reste à part">
      <h2 className="pricing-notes__title">Ce qui est compris — et les frais à prévoir à part</h2>
      <div className="pricing-cards__grid">
        <article className="pricing-card">
          <h3>Création</h3>
          <p className="text-muted">{commercialNotes.setupOnly}</p>
        </article>
        <article className="pricing-card">
          <h3 className="pricing-card__title-inline">
            <TermHint tip={TERM_TIPS.hebergementEtDomaine} nowrap>
              Hébergement et nom de domaine
            </TermHint>
          </h3>
          <p className="text-muted">{commercialNotes.hostingShort}</p>
        </article>
        <article className="pricing-card">
          <h3>Maintenance facultative</h3>
          <p className="text-muted">{commercialNotes.maintenanceShort}</p>
        </article>
      </div>
      <p className="commercial-footnote text-muted">{commercialNotes.thirdParty}</p>
    </aside>
  );
}
