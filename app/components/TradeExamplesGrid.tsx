import { Link } from "react-router";
import { sortedTradeSlugs, trades } from "~/data/trades";
import { getTradeMedia } from "~/data/trades/media";
import { tierLabels } from "~/data/offers";
import { publicUrl } from "~/lib/publicUrl";

type Props = {
  /** Limite le nombre de métiers affichés (accueil). */
  limit?: number;
};

export function TradeExamplesGrid({ limit }: Props) {
  const slugs = sortedTradeSlugs().slice(0, limit);

  return (
    <div className="grid grid-3">
      {slugs.map((slug) => {
        const trade = trades[slug];
        const essentielHero = getTradeMedia(slug)?.essentiel.hero;
        const previewSrc = essentielHero
          ? publicUrl(`img/${slug}/essentiel/01-hero-card.jpg`)
          : trade.hero.src;
        return (
          <article key={slug} className="demo-card demo-card--trade">
            <Link
              to={`/demos/${slug}/essentiel`}
              className="demo-card__preview"
              aria-label={`Voir un exemple de site ${trade.label}`}
            >
              <img src={previewSrc} alt="" width={640} height={400} loading="lazy" decoding="async" />
              <span className="demo-card__cta-overlay">Voir l’exemple</span>
            </Link>
            <div className="demo-card__body">
              <h2 style={{ fontSize: "1.35rem", marginTop: 0 }}>{trade.label}</h2>
              <p className="text-muted" style={{ fontSize: "0.95rem", marginBottom: "0.85rem" }}>
                {trade.tagline}
              </p>
              <Link to={`/demos/${slug}/essentiel`} className="btn btn-primary">
                Voir l’exemple
              </Link>
              <p className="demo-card__tiers text-muted">
                Voir aussi{" "}
                <Link to={`/demos/${slug}/avance`}>{tierLabels.avance}</Link>
                {" · "}
                <Link to={`/demos/${slug}/pro`}>{tierLabels.pro}</Link>
              </p>
            </div>
          </article>
        );
      })}
    </div>
  );
}
