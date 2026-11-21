import { Link } from "react-router";
import { TermHint, TERM_TIPS } from "~/components/TermHint";
import { brandTitle } from "~/lib/brand";

export const meta = () => [{ title: brandTitle("FAQ") }];

const items = [
  {
    q: "C’est quoi l’hébergement et le nom de domaine ?",
    a: (
      <>
        Le{" "}
        <TermHint tip={TERM_TIPS.nomDeDomaine}>nom de domaine</TermHint> est l’adresse de votre
        site (exemple : mon-entreprise.fr).{" "}
        <TermHint tip={TERM_TIPS.hebergement}>L’hébergement</TermHint> est l’endroit où le site est
        stocké pour être visible sur Internet. Vous les souscrivez chez un fournisseur (souvent
        OVH) ; je vous accompagne pour le paramétrage. [À VALIDER]
      </>
    ),
  },
  {
    q: "Que dois-je fournir ?",
    a: (
      <>
        En général : photos de vos réalisations, textes ou idées de textes, logo s’il existe, et
        vos coordonnées. Si quelque chose manque, on avance quand même avec ce que vous avez. [À
        VALIDER]
      </>
    ),
  },
  {
    q: "Combien de temps ça prend ?",
    a: <>[À VALIDER] — délai indicatif à préciser par formule (voir aussi le comparatif).</>,
  },
  {
    q: "Comment modifier mes photos et textes après la mise en ligne ?",
    a: (
      <>
        [À VALIDER] — selon la formule et la maintenance éventuelle : vous me demandez une
        modification, ou je vous montre comment faire les changements simples vous-même.
      </>
    ),
  },
  {
    q: "Combien d’ajustements sont inclus ?",
    a: (
      <>
        1 ajustement inclus par mois, quelle que soit la formule (Essentiel, Avancé ou Pro). Au‑delà,
        on en discute simplement.
      </>
    ),
  },
  {
    q: "Le site m’appartient-il ?",
    a: (
      <>
        Oui : le site créé pour vous vous appartient. Le nom de domaine et l’hébergement sont à
        votre nom chez le fournisseur que vous avez choisi.
      </>
    ),
  },
] as const;

export default function Faq() {
  return (
    <section className="section">
      <div className="container" style={{ maxWidth: "44rem" }}>
        <p className="eyebrow">Questions fréquentes</p>
        <h1>FAQ</h1>
        <p className="lead">
          Réponses en français simple. Les passages marqués [À VALIDER] seront confirmés avant
          l’ouverture.
        </p>
        <div className="faq-list">
          {items.map((item) => (
            <details key={item.q} className="faq-item">
              <summary>{item.q}</summary>
              <div className="faq-item__body">{item.a}</div>
            </details>
          ))}
        </div>
        <p style={{ marginTop: "2rem" }}>
          Une autre question ? <Link to="/contact">Écrivez-moi</Link>.
        </p>
      </div>
    </section>
  );
}
