import { useState, type FormEvent } from "react";
import { useOutletContext } from "react-router";
import type { TradeData } from "~/data/types";
import { demoCopy } from "~/lib/demoCopy";
import { artisanName, companyName } from "~/lib/personalize";
import { formatPhone } from "~/lib/format";

export default function DemoProContact() {
  const { trade } = useOutletContext<{ trade: TradeData }>();
  const copy = demoCopy(trade);
  const [status, setStatus] = useState<string | null>(null);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus(
      "Ceci est un exemple : le rendez-vous n’a pas été enregistré. Sur votre site, la demande arrivera dans votre boîte mail.",
    );
  };

  return (
    <main className="section">
      <div className="container" style={{ maxWidth: "40rem" }}>
        <h1>{copy.contactCta}</h1>
        <p className="text-muted">
          Exemple de formulaire de rendez-vous. Aucun message n’est envoyé depuis cette page.
        </p>
        <p>
          <strong>{companyName(trade)}</strong>
          <br />
          {artisanName(trade)} · {trade.defaultCity}
          <br />
          <a href={`tel:${trade.defaultPhone.replace(/\s/g, "")}`}>
            {formatPhone(trade.defaultPhone)}
          </a>
        </p>
        <form className="card" onSubmit={onSubmit}>
          <div className="form-field">
            <label htmlFor="motif">Motif</label>
            <select id="motif" name="motif" required defaultValue="">
              <option value="" disabled>
                Choisir…
              </option>
              {copy.contactMotifs.map((m) => (
                <option key={m.value} value={m.value}>
                  {m.label}
                </option>
              ))}
            </select>
          </div>
          <div className="form-field">
            <label htmlFor="date">Date souhaitée</label>
            <input id="date" name="date" type="date" required />
          </div>
          <div className="form-field">
            <label htmlFor="notes">Notes</label>
            <textarea id="notes" name="notes" placeholder={copy.detailHint} />
          </div>
          <button type="submit" className="btn btn-primary">
            Confirmer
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
