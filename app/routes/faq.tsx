import { Link } from "react-router";
import { TermHint, TERM_TIPS } from "~/components/TermHint";
import { DELIVERY_DELAY_NOTE } from "~/data/offers";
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
        OVH) ; je vous accompagne pour le paramétrage.
      </>
    ),
  },
  {
    q: "Que dois-je fournir ?",
    a: (
      <>
        En général : photos de vos réalisations (environ 3 pour Essentiel / Avancé, 5 ou plus pour
        Pro), textes ou idées de textes, logo s’il existe, et vos coordonnées. Si quelque chose
        manque, on avance quand même avec ce que vous avez — et on complète ensuite.
      </>
    ),
  },
  {
    q: "Combien de temps ça prend ?",
    a: (
      <>
        {DELIVERY_DELAY_NOTE} Le délai exact est confirmé après notre échange, selon vos éléments
        et les options choisies.
      </>
    ),
  },
  {
    q: "Comment modifier mes photos et textes après la mise en ligne ?",
    a: (
      <>
        Pour un changement de contenu simple (texte, photo, téléphone…), utilisez l’ajustement
        inclus dans votre formule : 1 par mois, Essentiel, Avancé ou Pro. La maintenance à 29 € /
        mois, si vous la prenez, couvre le suivi technique (mises à jour, surveillance, sauvegardes)
        et les petites corrections dans ce cadre — ce n’est pas la même chose. Pour les changements
        simples, je peux aussi vous montrer comment faire vous-même. Une refonte plus large passe
        par un devis.
      </>
    ),
  },
  {
    q: "Combien d’ajustements sont inclus ?",
    a: (
      <>
        1 ajustement de contenu simple par mois (texte, photo, coordonnées…), quelle que soit la
        formule (Essentiel, Avancé ou Pro). Au‑delà, on en discute simplement. La maintenance
        facultative à 29 € / mois reste un suivi technique à part ; elle ne remplace pas cet
        ajustement, et n’est pas obligatoire pour en bénéficier.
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
        <p className="lead">Réponses en français simple.</p>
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
