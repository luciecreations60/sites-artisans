import { useLocation, Link } from "react-router";
import type { OfferTier, TradeSlug } from "~/data/types";
import { tierLabels } from "~/data/offers";
import { BackToTop } from "~/components/BackToTop";
import { switchDemoTier } from "~/lib/demoMedia";
import { useProspectDemo } from "~/lib/ProspectDemoContext";
import {
  configuratorHrefFromDemo,
  persistDemoEntry,
  UX_LABELS,
} from "~/lib/configurator/bridge";
import { TRADE_SLUGS } from "~/data/trades";
import { loadConfiguratorState } from "~/lib/configurator/storage";

type Props = {
  tradeLabel: string;
  tradeSlug: string;
  tier: OfferTier;
};

const ALL_TIERS: OfferTier[] = ["essentiel", "avance", "pro"];

function isTradeSlug(value: string): value is TradeSlug {
  return (TRADE_SLUGS as string[]).includes(value);
}

/** Vrai seulement si le studio a vraiment été utilisé (pas un simple parcours démo). */
function hasStudioConfiguration(): boolean {
  try {
    const state = loadConfiguratorState();
    if (!state.tradeSlug || !state.planId) return false;
    const profileTouched = Boolean(
      state.profile.company?.trim() || state.profile.city?.trim(),
    );
    const hasOptions = state.desiredFeatureIds.length > 0;
    const visitedStudio = Boolean(state.clientLocalId);
    return visitedStudio || profileTouched || hasOptions;
  } catch {
    return false;
  }
}

export function DemoChrome({ tradeLabel, tradeSlug, tier }: Props) {
  const location = useLocation();
  const prospect = useProspectDemo();
  const showBackToConfig = !prospect && hasStudioConfiguration();

  const pathSlug = prospect ? prospect.demo.public_slug : tradeSlug;
  const basePrefix = prospect ? "/demo" : "/demos";
  const tiers = prospect ? prospect.enabledTiers : ALL_TIERS;
  const previewQ = prospect?.isPreview ? "?preview=1" : "";

  const onPersonalize = () => {
    if (isTradeSlug(tradeSlug)) {
      persistDemoEntry(tradeSlug, tier);
    }
  };

  return (
    <div className="demo-chrome">
      {prospect?.isPreview && (
        <div className="demo-chrome__preview-banner" role="status">
          Aperçu admin — non public · les vues ne sont pas comptabilisées
        </div>
      )}
      <div className="container demo-chrome__inner">
        <div className="demo-chrome__left">
          <p style={{ margin: 0 }}>
            {prospect ? (
              <>
                <Link to={`/demo/${pathSlug}${previewQ}`}>Retour à la démo</Link>
                {" · "}
                {tierLabels[tier]} — {tradeLabel}
              </>
            ) : (
              <>
                <Link to="/demos">{UX_LABELS.gallery}</Link>
                {" · "}
                {tierLabels[tier]} — {tradeLabel}
              </>
            )}
          </p>
          <div className="demo-tier-switch" role="navigation" aria-label={UX_LABELS.comparePlans}>
            <span className="demo-tier-switch__label">Version :</span>
            {tiers.map((t) => (
              <Link
                key={t}
                to={
                  switchDemoTier(location.pathname, pathSlug, tier, t, basePrefix) + previewQ
                }
                className={t === tier ? "is-active" : undefined}
                aria-current={t === tier ? "page" : undefined}
              >
                {tierLabels[t]}
              </Link>
            ))}
          </div>
        </div>
        <p className="demo-chrome__actions" style={{ margin: 0, opacity: 0.95 }}>
          {prospect ? (
            "Démonstration personnalisée"
          ) : (
            <>
              <span className="demo-chrome__hint">Contenu illustratif</span>
              <Link
                to={configuratorHrefFromDemo(tradeSlug, tier)}
                className="btn btn-primary demo-chrome__cta"
                onClick={onPersonalize}
              >
                {UX_LABELS.personalizeModel}
              </Link>
              {showBackToConfig ? (
                <Link
                  to={configuratorHrefFromDemo(tradeSlug, tier, { step: 5 })}
                  className="demo-chrome__text-link"
                  onClick={onPersonalize}
                >
                  {UX_LABELS.backToConfig}
                </Link>
              ) : null}
            </>
          )}
        </p>
      </div>
      <BackToTop />
    </div>
  );
}
