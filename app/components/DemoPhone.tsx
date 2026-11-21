import { formatPhone } from "~/lib/format";

type Props = {
  phone: string;
  className?: string;
};

/**
 * Numéro de démo (plage ARCEP fiction) : affichage seul, sans lien tel:
 * car ces numéros ne doivent pas être appelés.
 */
export function DemoPhone({ phone, className }: Props) {
  return (
    <span className={className} title="Numéro fictif de démonstration (non appelable)">
      {formatPhone(phone)}
      <span className="visually-hidden"> (numéro fictif, non appelable)</span>
    </span>
  );
}
