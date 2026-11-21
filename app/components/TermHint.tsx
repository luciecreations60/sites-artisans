import { useId, useState, type ReactNode } from "react";

type Props = {
  /** Terme affiché (peut être le jargon ou déjà reformulé). */
  children: ReactNode;
  /** Explication courte en français simple. */
  tip: string;
  /** Empêche le retour à la ligne dans le libellé (ex. titres de carte). */
  nowrap?: boolean;
};

/**
 * Info-bulle utilisable au clavier et au toucher (pas seulement au survol).
 * Bouton + aria-expanded / aria-controls.
 */
export function TermHint({ children, tip, nowrap = false }: Props) {
  const [open, setOpen] = useState(false);
  const tipId = useId();

  return (
    <span className={`term-hint${nowrap ? " term-hint--nowrap" : ""}${open ? " is-open" : ""}`}>
      <button
        type="button"
        className="term-hint__trigger"
        aria-expanded={open}
        aria-controls={tipId}
        onClick={() => setOpen((v) => !v)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setOpen((v) => !v);
          }
          if (e.key === "Escape") setOpen(false);
        }}
        onBlur={(e) => {
          if (!e.currentTarget.parentElement?.contains(e.relatedTarget as Node)) {
            setOpen(false);
          }
        }}
      >
        <span className="term-hint__label">{children}</span>
        <span className="term-hint__mark" aria-hidden>
          ?
        </span>
      </button>
      <span id={tipId} className="term-hint__tip" role="note" hidden={!open}>
        {tip}
      </span>
    </span>
  );
}

/** Lexique partagé — reformulations / explications. */
export const TERM_TIPS = {
  hebergement:
    "L’endroit où votre site « vit » sur Internet, pour que vos clients puissent l’ouvrir.",
  nomDeDomaine:
    "L’adresse de votre site (exemple : mon-entreprise.fr) que l’on tape dans le navigateur.",
  hebergementEtDomaine:
    "L’hébergement est l’endroit où le site est stocké ; le nom de domaine est l’adresse (ex. mon-entreprise.fr). Vous les souscrivez chez un fournisseur ; je vous accompagne pour le paramétrage.",
  tvaFranchise: "Pas de TVA à ajouter au prix.",
  ht: "Hors taxes : prix avant TVA. Si vous êtes en franchise en base de TVA, le montant affiché est en pratique ce que vous payez.",
  multipage: "Un site avec plusieurs pages (accueil, services, réalisations…), pas une seule page.",
  estimateur:
    "Un calcul approximatif pour donner une idée de budget — ce n’est pas un devis définitif.",
  filtrageProjets: "Vos réalisations classées par type de travaux.",
  referencementLocal: "Pour apparaître sur Google près de chez vous.",
  directionArtistique:
    "Le choix de l’ambiance visuelle : couleurs, photos, typographie, pour que le site vous ressemble.",
  storytelling:
    "Raconter votre métier avec des mots simples et humains, pas seulement une liste de services.",
} as const;
