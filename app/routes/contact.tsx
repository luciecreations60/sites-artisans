import { useEffect, useId, useState, type FormEvent } from "react";
import { Link, useSearchParams } from "react-router";
import { BRAND_EMAIL, BRAND_NAME, BRAND_PHONE, brandTitle } from "~/lib/brand";
import { loadConfiguratorState, formatConfigSummary } from "~/lib/configurator/storage";
import {
  isPublicContactConfigured,
  sendPublicContact,
  validatePublicContact,
} from "~/lib/publicContact";

export const meta = () => [{ title: brandTitle("Contact") }];

type FieldErrors = Partial<
  Record<"name" | "email" | "phone" | "message" | "consent", string>
>;

export default function Contact() {
  const [searchParams] = useSearchParams();
  const fromConfigurator = searchParams.get("from") === "configurateur";
  const [summary, setSummary] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState(
    fromConfigurator
      ? "Bonjour, j’ai préparé un aperçu de mon futur site et souhaite en discuter."
      : "",
  );
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const formErrorId = useId();
  const configured = isPublicContactConfigured();

  useEffect(() => {
    try {
      const fromSession = sessionStorage.getItem("sa-contact-config-summary");
      if (fromSession) {
        setSummary(fromSession);
        return;
      }
    } catch {
      /* ignore */
    }
    if (fromConfigurator) {
      setSummary(formatConfigSummary(loadConfiguratorState()));
    }
  }, [fromConfigurator]);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFormError(null);
    const nextErrors = validatePublicContact({ name, email, phone, message, consent });
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setBusy(true);
    const result = await sendPublicContact({
      name,
      email,
      phone,
      message,
      context: summary || undefined,
      subject: `Contact ${BRAND_NAME} — ${name.trim()}`,
    });
    setBusy(false);

    if (!result.ok) {
      setFormError(result.error);
      return;
    }
    setSent(true);
  }

  return (
    <section className="section">
      <div className="container contact-layout">
        <div>
          <p className="eyebrow">Contact</p>
          <h1>Parlons de votre projet.</h1>
          <p className="lead">
            Racontez-moi votre métier et ce dont vous avez besoin — même en deux lignes. Réponse
            sous 24 à 48 h, sans engagement.
          </p>
          {summary && (
            <aside className="contact-config-summary" aria-label="Récapitulatif de votre aperçu">
              <h2>Votre aperçu en cours</h2>
              <pre>{summary}</pre>
              <p>
                <Link to="/configurateur">Modifier mon aperçu</Link>
              </p>
            </aside>
          )}
          <ul className="contact-coords text-muted">
            <li>
              E-mail :{" "}
              <a href={`mailto:${BRAND_EMAIL}`}>{BRAND_EMAIL}</a>
            </li>
            <li>
              Téléphone :{" "}
              {BRAND_PHONE.startsWith("[") ? (
                <span>{BRAND_PHONE}</span>
              ) : (
                <a href={`tel:${BRAND_PHONE.replace(/\s/g, "")}`}>{BRAND_PHONE}</a>
              )}
            </li>
            <li>Basée dans l’Oise — aussi à distance partout en France</li>
          </ul>
        </div>

        <div className="contact-panel">
          {sent ? (
            <div className="contact-success" role="status">
              <h2>Message bien envoyé</h2>
              <p>
                Merci {name.trim() || ""}. Je vous réponds sous 24 à 48 h à l’adresse{" "}
                <strong>{email.trim()}</strong>.
              </p>
              <p className="text-muted">
                Si vous avez besoin d’ajouter quelque chose en attendant, écrivez-moi à{" "}
                <a href={`mailto:${BRAND_EMAIL}`}>{BRAND_EMAIL}</a>.
              </p>
              <p>
                <Link to="/">Retour à l’accueil</Link>
              </p>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate>
              {!configured && (
                <p className="contact-form-note" role="status">
                  Remplissez le formulaire puis cliquez sur « Ouvrir un e-mail » : votre messagerie
                  s’ouvre avec le message prêt à envoyer à{" "}
                  <a href={`mailto:${BRAND_EMAIL}`}>{BRAND_EMAIL}</a>.
                </p>
              )}

              <div className="form-field">
                <label htmlFor="contact-name">Nom</label>
                <input
                  id="contact-name"
                  name="name"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  aria-invalid={errors.name ? true : undefined}
                  aria-describedby={errors.name ? "contact-name-error" : undefined}
                />
                {errors.name && (
                  <p id="contact-name-error" className="form-error" role="alert">
                    {errors.name}
                  </p>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="contact-email">E-mail</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  aria-invalid={errors.email ? true : undefined}
                  aria-describedby={errors.email ? "contact-email-error" : undefined}
                />
                {errors.email && (
                  <p id="contact-email-error" className="form-error" role="alert">
                    {errors.email}
                  </p>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="contact-phone">
                  Téléphone <span className="text-muted">(facultatif)</span>
                </label>
                <input
                  id="contact-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  aria-invalid={errors.phone ? true : undefined}
                  aria-describedby={errors.phone ? "contact-phone-error" : undefined}
                />
                {errors.phone && (
                  <p id="contact-phone-error" className="form-error" role="alert">
                    {errors.phone}
                  </p>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  placeholder="Exemple : Bonjour, je suis peintre à Senlis et je cherche un site simple pour montrer mes chantiers et recevoir des demandes de devis."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  aria-invalid={errors.message ? true : undefined}
                  aria-describedby={errors.message ? "contact-message-error" : undefined}
                />
                {errors.message && (
                  <p id="contact-message-error" className="form-error" role="alert">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="form-field form-consent">
                <label className="form-consent__label" htmlFor="contact-consent">
                  <input
                    id="contact-consent"
                    name="consent"
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    aria-invalid={errors.consent ? true : undefined}
                    aria-describedby={errors.consent ? "contact-consent-error" : undefined}
                  />
                  <span>
                    J’accepte d’être recontacté(e) au sujet de ce message. Vos informations sont
                    traitées selon la{" "}
                    <Link to="/confidentialite">politique de confidentialité</Link>.
                  </span>
                </label>
                {errors.consent && (
                  <p id="contact-consent-error" className="form-error" role="alert">
                    {errors.consent}
                  </p>
                )}
              </div>

              {formError && (
                <p id={formErrorId} className="form-error" role="alert">
                  {formError}
                </p>
              )}

              {configured ? (
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={busy}
                  aria-describedby={formError ? formErrorId : undefined}
                >
                  {busy ? "Envoi en cours…" : "Envoyer ma demande"}
                </button>
              ) : (
                <a
                  className="btn btn-primary"
                  href={`mailto:${BRAND_EMAIL}?subject=${encodeURIComponent(
                    `Contact ${BRAND_NAME} — ${name.trim() || "demande"}`,
                  )}&body=${encodeURIComponent(
                    [
                      name.trim() && `Nom : ${name.trim()}`,
                      email.trim() && `E-mail : ${email.trim()}`,
                      phone.trim() && `Téléphone : ${phone.trim()}`,
                      "",
                      message.trim() || "(Décrivez votre besoin ici)",
                      summary ? `\n—\nRécap aperçu :\n${summary}` : "",
                    ]
                      .filter(Boolean)
                      .join("\n"),
                  )}`}
                >
                  Ouvrir un e-mail
                </a>
              )}
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
