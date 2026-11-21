import { STATIC_PLANS } from "~/data/catalog/staticCatalog";
import type { OfferTier } from "~/data/types";
import { formatEuro } from "~/lib/format";
import { centsToEuroLabel } from "~/lib/catalog/pricing";

/**
 * Source unique des formules marketing (accueil, offres, comparatif, pont studio).
 * Prix = STATIC_PLANS (catalogue). Highlights / lignes comparatif = ce fichier.
 *
 * - Espace client : inclus dans les 3 formules (`client_space`)
 * - Prise de rendez-vous externe : option partout (`booking_external`)
 */

/**
 * Passer à `true` lorsque le studio tarifaire est opérationnel.
 * Active la formulation définitive sur l’accueil (tarif immédiat).
 */
export const PRICING_CONFIGURATOR_LIVE = true;

/** Mentions TVA — micro-entreprise en franchise en base (art. 293 B du CGI). */
export const VAT_FRANCHISE_NOTE = "TVA non applicable, art. 293 B du CGI";

export const HOME_VALUE_PROP = {
  interim:
    "Choisissez votre métier, personnalisez votre futur site et découvrez nos offres en toute transparence.",
  final:
    "Choisissez votre métier, personnalisez votre site et estimez votre tarif en direct. Le devis détaillé suit après échange.",
} as const;

export function homeValuePropLine(): string {
  return PRICING_CONFIGURATOR_LIVE ? HOME_VALUE_PROP.final : HOME_VALUE_PROP.interim;
}

export type OfferFeature = {
  label: string;
  essentiel: boolean | string;
  avance: boolean | string;
  pro: boolean | string;
};

export type OfferPlan = {
  tier: OfferTier;
  name: string;
  tagline: string;
  /** Prix de création de référence (euros). Susceptible d’ajustement. */
  setupPrice: number;
  /** Centimes — source catalogue. */
  setupPriceCents: number;
  highlights: string[];
};

/** Libellé d’affichage du prix de création (ex. « 490 € »). */
export function formatSetupPrice(amount: number): string {
  return formatEuro(amount);
}

export function formatSetupPriceCents(cents: number): string {
  return centsToEuroLabel(cents);
}

/**
 * Notes commerciales partagées — création vs frais tiers vs maintenance.
 * Hébergement : prix indicatifs OVH (fournisseur assujetti → HT chez OVH).
 * Prix Site AZ : franchise en base de TVA → pas de « HT », mention 293 B.
 */
export const commercialNotes = {
  setupOnly: "À partir de 490 €, une seule fois. Devis détaillé après échange.",
  priceNetNote: "Prix net, sans TVA",
  vatNote: VAT_FRANCHISE_NOTE,
  vatTip: "Pas de TVA à ajouter au prix affiché (micro-entreprise en franchise en base).",
  hosting:
    "À votre charge auprès d’OVH (ou d’un autre fournisseur) : à partir d’environ 2,60 € HT/mois (~31 € HT/an) pour un hébergement Starter au tarif de renouvellement. Nom de domaine : quelques euros par an (parfois gratuit la 1re année chez le fournisseur). Vous souscrivez et payez directement le fournisseur — je vous accompagne pour le paramétrage et la prise en main.",
  hostingShort:
    "Vous souscrivez l’hébergement et le nom de domaine chez OVH (ou un autre fournisseur). Indicatif : dès environ 2,60 € HT/mois (tarif fournisseur). Je vous accompagne pour le paramétrage.",
  maintenance:
    "Facultative, à partir de 29 € / mois : suivi technique (mises à jour, surveillance, sauvegardes) et petites corrections dans ce cadre. Distinct de l’ajustement de contenu inclus dans votre formule. L’hébergement et le nom de domaine restent séparés (chez OVH ou autre). Jamais imposée.",
  maintenanceShort:
    "Facultative, dès 29 € / mois : suivi technique (mises à jour, surveillance, sauvegardes) et petites corrections. Distinct de l’ajustement de contenu inclus dans la formule. Jamais imposée.",
  printExtras:
    "Extras print & communication (QR code, actualités, carte de visite, flyer…) : tarifs « à partir de » dans l’aperçu. Impression toujours à votre charge.",
  thirdParty:
    "Les outils métier externes (agenda, paiement, etc.) restent à votre charge auprès de leurs éditeurs. Sur le site, on peut simplement intégrer un lien vers ces outils.",
  /** Note de bas de page du comparatif — lignes marquées *. */
  atYourChargeFootnote:
    "* À votre charge : frais payés directement au fournisseur (OVH, éditeur d’outil, etc.), hors prix de création Site AZ. Pour l’hébergement et le nom de domaine, je vous accompagne au paramétrage et à la prise en main. Pour les outils externes, un lien depuis votre site suffit souvent.",
} as const;

/**
 * Points forts affichés sur Accueil / Offres.
 * Cohérents avec le catalogue : espace client inclus partout ;
 * prise de rendez-vous = option (outil / lien externe).
 */
const HIGHLIGHTS: Record<OfferTier, string[]> = {
  essentiel: [
    "Une page unique soignée",
    "Coordonnées et formulaire de contact",
    "Présentation de vos services",
    "Quelques réalisations",
    "Espace client pour le suivi de projet",
    "1 ajustement inclus par mois",
    "Adapté mobile",
  ],
  avance: [
    "Plusieurs pages (accueil, services, réalisations…)",
    "Vos réalisations classées par type de travaux",
    "Demande de devis guidée",
    "Zone d’intervention visible",
    "Espace client pour le suivi de projet",
    "1 ajustement inclus par mois",
  ],
  pro: [
    "Design immersif et pages détaillées",
    "Fiches projet avec photos avant / après",
    "Estimateur indicatif en ligne",
    "Formulaire de contact",
    "Prise de rendez-vous en option (outil externe)",
    "Espace client pour le suivi de projet",
    "1 ajustement inclus par mois",
    "Accompagnement contenu au lancement",
  ],
};

/** Adaptateur marketing → catalogue (prix uniques via STATIC_PLANS). */
export const offerPlans: OfferPlan[] = STATIC_PLANS.map((plan) => ({
  tier: plan.id,
  name: plan.name,
  tagline: plan.description,
  setupPrice: plan.setupPriceCents / 100,
  setupPriceCents: plan.setupPriceCents,
  highlights: HIGHLIGHTS[plan.id],
}));

export const comparisonFeatures: OfferFeature[] = [
  {
    label: "Nombre de pages",
    essentiel: "1 page",
    avance: "Plusieurs pages (environ 5)",
    pro: "Plusieurs pages (8 et plus)",
  },
  {
    label: "Design & direction artistique",
    essentiel: "Sobre et clair",
    avance: "Éditorial soigné",
    pro: "Sur-mesure immersif",
  },
  { label: "Présentation des services", essentiel: "Liste simple", avance: "Pages détaillées", pro: "Pages + mise en avant" },
  { label: "Galerie / réalisations", essentiel: "3 projets", avance: "Galerie filtrable", pro: "Fiches projet détaillées" },
  { label: "Photos avant / après", essentiel: "Option (+150 €)", avance: "Option (+150 €)", pro: true },
  { label: "Formulaire de contact", essentiel: true, avance: true, pro: true },
  { label: "Bouton d’appel sur mobile", essentiel: true, avance: true, pro: true },
  { label: "Demande de devis", essentiel: "Option (+90 €)", avance: "Formulaire guidé", pro: "Guidé + estimateur" },
  { label: "Estimateur en ligne", essentiel: "Option (+180 €)", avance: "Option (+180 €)", pro: true },
  { label: "Galerie filtrable", essentiel: "Option (+120 €)", avance: true, pro: true },
  {
    label: "Prise de rendez-vous",
    essentiel: "Option (+49 € mise en place)*",
    avance: "Option (+49 € mise en place)*",
    pro: "Option (+49 € mise en place)*",
  },
  { label: "Zone d’intervention", essentiel: "Mention", avance: "Mise en avant", pro: "Mise en avant" },
  { label: "Avis clients", essentiel: true, avance: true, pro: true },
  { label: "Optimisation mobile", essentiel: true, avance: true, pro: true },
  {
    label: "Pour apparaître sur Google près de chez vous",
    essentiel: true,
    avance: "Renforcé",
    pro: "Renforcé",
  },
  {
    label: "Nom de domaine*",
    essentiel: "À votre charge*",
    avance: "À votre charge*",
    pro: "À votre charge*",
  },
  {
    label: "Hébergement*",
    essentiel: "À votre charge* (indic. dès ~2,60 € HT/mois)",
    avance: "À votre charge* (indic. dès ~2,60 € HT/mois)",
    pro: "À votre charge* (indic. dès ~2,60 € HT/mois)",
  },
  {
    label: "Maintenance Site AZ",
    essentiel: `Facultative (dès 29 € / mois)`,
    avance: `Facultative (dès 29 € / mois)`,
    pro: `Facultative (dès 29 € / mois)`,
  },
  { label: "Espace client suivi de projet", essentiel: "Inclus", avance: "Inclus", pro: "Inclus" },
  {
    label: "Accompagnement rédaction",
    essentiel: "Textes de base",
    avance: "Textes complets",
    pro: "Textes + storytelling",
  },
  {
    label: "Nombre d’ajustements inclus",
    essentiel: "1 par mois",
    avance: "1 par mois",
    pro: "1 par mois",
  },
  {
    label: "Délai indicatif",
    essentiel: "≈ 1 semaine",
    avance: "≈ 2 semaines",
    pro: "≈ 3 semaines",
  },
];

/**
 * Délais = jours ouvrés après réception des éléments nécessaires
 * (photos, textes / idées de textes, logo s’il existe, coordonnées).
 * Essentiel ≈ 5–7 j · Avancé ≈ 10–14 j · Pro ≈ 15–21 j.
 */
export const DELIVERY_DELAY_NOTE =
  "Délais indicatifs en jours ouvrés, à compter de la réception de vos éléments (photos, textes, logo, coordonnées). Essentiel ≈ 1 semaine · Avancé ≈ 2 semaines · Pro ≈ 3 semaines.";

export const tierLabels: Record<OfferTier, string> = {
  essentiel: "Essentiel",
  avance: "Avancé",
  pro: "Pro",
};
