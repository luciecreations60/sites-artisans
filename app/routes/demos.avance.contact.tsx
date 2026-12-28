import { useState, type FormEvent } from "react";
import { useOutletContext } from "react-router";
import type { TradeData } from "~/data/types";
import { formatPhone } from "~/lib/format";
import { artisanName } from "~/lib/personalize";

export default function DemoAvanceContact() {
  const { trade } = useOutletContext<{ trade: TradeData }>();
  const [status, setStatus] = useState<string | null>(null);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus(
      "Ceci est un exemple : le message n’a pas été envoyé. Sur votre site, il arrivera dans votre boîte mail.",
    );
  };

  return (
    <main className="section">
      <div className="container grid grid-2">
        <div>
          <h1>Contact</h1>
          <p className="text-muted">
            Exemple de formulaire. Aucun message n’est envoyé depuis cette page.
          </p>
          <p>
            <strong>{artisanName(trade)}</strong>
            <br />
            {trade.defaultCity}
          </p>
          <p>
            <a href={`tel:${trade.defaultPhone.replace(/\s/g, "")}`}>
              {formatPhone(trade.defaultPhone)}
            </a>
            <br />
            <a href={`mailto:${trade.defaultEmail}`}>{trade.defaultEmail}</a>
          </p>
        </div>
        <form className="card" onSubmit={onSubmit}>
          <div className="form-field">
            <label htmlFor="msg">Message</label>
            <textarea id="msg" name="msg" required />
          </div>
          <button type="submit" className="btn btn-primary">
            Envoyer
          </button>
          {status ? (
            <p className="demo-form-status" role="status">
              {status}
            </p>
          ) : null}
        </form>
      </div>
    </main>
  );
}
