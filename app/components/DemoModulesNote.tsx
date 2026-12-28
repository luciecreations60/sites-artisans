import type { DemoModules } from "~/lib/templates/demoModules";
import { STATIC_FEATURES } from "~/data/catalog/staticCatalog";

type Props = {
  modules: DemoModules;
};

const FEATURE_NAMES = new Map(STATIC_FEATURES.map((feature) => [feature.id, feature.name]));

function publicOptionLabel(raw: string): string {
  const unavailable = raw.match(/^(.*) \(indisponible en .+\)$/);
  const id = unavailable?.[1] ?? raw;
  const name = FEATURE_NAMES.get(id) ?? id.replaceAll("_", " ");
  return unavailable ? `${name} (indisponible pour cette formule)` : name;
}

/** Signale honnêtement les options choisies sans composant démo. */
export function DemoModulesNote({ modules }: Props) {
  if (modules.unavailableSelected.length === 0) return null;
  const labels = modules.unavailableSelected.map(publicOptionLabel);
  return (
    <div className="demo-modules-note" role="status">
      <p>
        Certaines options choisies ne sont pas encore visibles dans cet exemple (
        {labels.join(", ")}). Elles restent dans votre configuration.
      </p>
    </div>
  );
}
