import { useOutletContext } from "react-router";
import { DemoPhone } from "~/components/DemoPhone";
import type { TradeData } from "~/data/types";
import { artisanName } from "~/lib/personalize";

export default function DemoAvanceContact() {
  const { trade } = useOutletContext<{ trade: TradeData }>();

  return (
    <main className="section">
      <div className="container grid grid-2">
        <div>
          <h1>Contact</h1>
          <p>
            <strong>{artisanName(trade)}</strong>
            <br />
            {trade.defaultCity}
          </p>
          <p>
            <DemoPhone phone={trade.defaultPhone} />
            <br />
            <a href={`mailto:${trade.defaultEmail}`}>{trade.defaultEmail}</a>
          </p>
        </div>
        <form
          className="card"
          onSubmit={(e) => {
            e.preventDefault();
            alert("Démonstration — formulaire non connecté.");
          }}
        >
          <div className="form-field">
            <label htmlFor="avance-nom">Nom</label>
            <input id="avance-nom" name="nom" type="text" required autoComplete="name" />
          </div>
          <div className="form-field">
            <label htmlFor="avance-contact">E-mail ou téléphone</label>
            <input
              id="avance-contact"
              name="contact"
              type="text"
              required
              autoComplete="email"
              inputMode="email"
            />
          </div>
          <div className="form-field">
            <label htmlFor="msg">Message</label>
            <textarea id="msg" name="msg" required />
          </div>
          <button type="submit" className="btn btn-primary">
            Envoyer
          </button>
        </form>
      </div>
    </main>
  );
}
