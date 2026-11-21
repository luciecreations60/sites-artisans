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

function hasSavedConfiguration(): boolean {
  try {
    const state = loadConfiguratorState();
    return Boolean(state.tradeSlug && state.planId);
  } catch {
    return false;
  }
}

export function DemoChrome({ tradeLabel, tradeSlug, tier }: Props) {
  const location = useLocation();
  const prospect = useProspectDemo();
  const showBackToConfig = !prospect && hasSavedConfiguration();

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
                onClick={() => {
                  if (!prospect && isTradeSlug(tradeSlug)) {
                    persistDemoEntry(tradeSlug, t);
                  }
                }}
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
              Contenu illustratif ·{" "}
              <Link
                to={configuratorHrefFromDemo(tradeSlug, tier)}
                className="btn btn-ghost"
                style={{
                  padding: "0.35rem 0.65rem",
                  fontSize: "0.875rem",
                  color: "#fff",
                  borderColor: "#ffffff55",
                  minHeight: 44,
                }}
                onClick={onPersonalize}
              >
                {UX_LABELS.personalizeModel}
              </Link>
              {showBackToConfig && (
                <>
                  {" · "}
                  <Link
                    to={configuratorHrefFromDemo(tradeSlug, tier, { step: 5 })}
                    className="btn btn-ghost"
                    style={{
                      padding: "0.35rem 0.65rem",
                      fontSize: "0.875rem",
                      color: "#fff",
                      borderColor: "#ffffff55",
                      minHeight: 44,
                    }}
                    onClick={onPersonalize}
                  >
                    {UX_LABELS.backToConfig}
                  </Link>
                </>
              )}
            </>
          )}
        </p>
      </div>
      <BackToTop />
    </div>
  );
}
