import { Link } from "react-router";

/** Bandeau discret — pages publiques Site AZ uniquement (hors démos). */
export function SoftLaunchBanner() {
  return (
    <div className="soft-launch-banner" role="status">
      <div className="container soft-launch-banner__inner">
        <p>
          Ouverture officielle le 1<sup>er</sup> janvier 2027. Vous pouvez déjà essayer l’aperçu et{" "}
          <Link to="/contact">m’écrire</Link>.
        </p>
      </div>
    </div>
  );
}
