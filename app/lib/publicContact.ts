/**
 * Envoi de formulaires publics depuis GitHub Pages.
 * Providers supportés (clé uniquement via variables d’environnement) :
 * - Web3Forms (`VITE_WEB3FORMS_ACCESS_KEY`)
 * - Formspree (`VITE_FORMSPREE_ENDPOINT`, ex. https://formspree.io/f/xxxx)
 *
 * Aucune clé secrète n’est commitée : seules des clés publiques / endpoints
 * destinés au navigateur sont attendus.
 */

export type PublicContactPayload = {
  name: string;
  email: string;
  phone?: string;
  message: string;
  /** Contexte libre (récap configurateur, page d’origine…). */
  context?: string;
  /** Sujet affiché côté boîte mail. */
  subject?: string;
};

export type PublicContactResult =
  | { ok: true }
  | { ok: false; error: string; missingConfig?: boolean };

export type PublicContactProvider = "web3forms" | "formspree" | "none";

export function detectPublicContactProvider(): PublicContactProvider {
  const web3 = (import.meta.env.VITE_WEB3FORMS_ACCESS_KEY as string | undefined)?.trim();
  const formspree = (import.meta.env.VITE_FORMSPREE_ENDPOINT as string | undefined)?.trim();
  if (web3 && web3 !== "your_web3forms_access_key") return "web3forms";
  if (formspree && !formspree.includes("xxxx")) return "formspree";
  return "none";
}

export function isPublicContactConfigured(): boolean {
  return detectPublicContactProvider() !== "none";
}

const MISSING_CONFIG =
  "L’envoi en ligne n’est pas encore configuré. Écrivez-moi directement par e-mail, ou revenez un peu plus tard.";

export async function sendPublicContact(
  payload: PublicContactPayload,
): Promise<PublicContactResult> {
  const provider = detectPublicContactProvider();
  if (provider === "none") {
    return { ok: false, error: MISSING_CONFIG, missingConfig: true };
  }

  const name = payload.name.trim();
  const email = payload.email.trim();
  const phone = (payload.phone ?? "").trim();
  const message = payload.message.trim();
  const context = (payload.context ?? "").trim();
  const subject =
    (payload.subject ?? "").trim() || `Contact Site AZ — ${name || "sans nom"}`;

  if (provider === "web3forms") {
    const accessKey = (import.meta.env.VITE_WEB3FORMS_ACCESS_KEY as string).trim();
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: accessKey,
          subject,
          name,
          email,
          phone: phone || undefined,
          message,
          context: context || undefined,
          from_name: name,
          replyto: email,
        }),
      });
      const data = (await res.json().catch(() => null)) as
        | { success?: boolean; message?: string }
        | null;
      if (!res.ok || !data?.success) {
        return {
          ok: false,
          error:
            data?.message ||
            "L’envoi n’a pas fonctionné. Réessayez dans un instant, ou écrivez-moi par e-mail.",
        };
      }
      return { ok: true };
    } catch {
      return {
        ok: false,
        error:
          "Impossible de joindre le service d’envoi. Vérifiez votre connexion, ou écrivez-moi par e-mail.",
      };
    }
  }

  // Formspree
  const endpoint = (import.meta.env.VITE_FORMSPREE_ENDPOINT as string).trim();
  try {
    const body = new FormData();
    body.set("name", name);
    body.set("email", email);
    if (phone) body.set("phone", phone);
    body.set("message", message);
    if (context) body.set("context", context);
    body.set("_subject", subject);

    const res = await fetch(endpoint, {
      method: "POST",
      headers: { Accept: "application/json" },
      body,
    });
    const data = (await res.json().catch(() => null)) as
      | { ok?: boolean; error?: string; errors?: Array<{ message?: string }> }
      | null;
    if (!res.ok) {
      const detail =
        data?.error ||
        data?.errors?.map((e) => e.message).filter(Boolean).join(" ") ||
        null;
      return {
        ok: false,
        error:
          detail ||
          "L’envoi n’a pas fonctionné. Réessayez dans un instant, ou écrivez-moi par e-mail.",
      };
    }
    return { ok: true };
  } catch {
    return {
      ok: false,
      error:
        "Impossible de joindre le service d’envoi. Vérifiez votre connexion, ou écrivez-moi par e-mail.",
    };
  }
}

/** Validation côté client, messages en français. */
export function validatePublicContact(fields: {
  name: string;
  email: string;
  phone?: string;
  message: string;
  consent: boolean;
}): Partial<Record<"name" | "email" | "phone" | "message" | "consent", string>> {
  const errors: Partial<
    Record<"name" | "email" | "phone" | "message" | "consent", string>
  > = {};
  const name = fields.name.trim();
  const email = fields.email.trim();
  const phone = (fields.phone ?? "").trim();
  const message = fields.message.trim();

  if (!name) errors.name = "Indiquez votre nom.";
  else if (name.length < 2) errors.name = "Le nom semble trop court.";

  if (!email) errors.email = "Indiquez votre adresse e-mail.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Cette adresse e-mail ne semble pas valide.";
  }

  if (phone) {
    const digits = phone.replace(/[\s./()-]/g, "");
    if (!/^\+?\d{8,15}$/.test(digits)) {
      errors.phone = "Le numéro de téléphone ne semble pas valide.";
    }
  }

  if (!message) errors.message = "Écrivez quelques mots sur votre besoin.";
  else if (message.length < 10) {
    errors.message = "Précisez un peu plus votre besoin (au moins 10 caractères).";
  }

  if (!fields.consent) {
    errors.consent =
      "Cochez la case pour accepter que je vous recontacte au sujet de votre message.";
  }

  return errors;
}
