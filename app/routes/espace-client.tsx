import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { Link, useNavigate } from "react-router";
import { useAuth } from "~/lib/auth";
import {
  PortalLanding,
  PortalSetupNeeded,
} from "~/components/portal/PortalHome";
import { LoadingState } from "~/components/portal/PortalUi";
import { greetTitle, isAdminRole, offerLabel } from "~/lib/portal";
import { getSupabase } from "~/lib/supabase";
import {
  PROJECT_STATUS_LABELS,
  type Project,
  type ProjectStatus,
} from "~/lib/supabase.types";

export const meta = () => [{ title: "Espace client — Site AZ" }];

export default function EspaceClient() {
  const { configured, loading, user, profile, signIn } = useAuth();
  const navigate = useNavigate();
  const [loadTimedOut, setLoadTimedOut] = useState(false);

  useEffect(() => {
    if (!loading && user && isAdminRole(profile?.role)) {
      navigate("/admin", { replace: true });
    }
  }, [loading, user, profile, navigate]);

  useEffect(() => {
    if (!loading) {
      setLoadTimedOut(false);
      return;
    }
    const t = window.setTimeout(() => setLoadTimedOut(true), 8000);
    return () => window.clearTimeout(t);
  }, [loading]);

  if (!configured) return <PortalSetupNeeded />;

  if (loading && !loadTimedOut) {
    return (
      <EspaceClientShell>
        <LoadingState label="Chargement de votre session…" />
        <InlineLoginHint />
      </EspaceClientShell>
    );
  }

  if (loading && loadTimedOut) {
    return (
      <EspaceClientShell>
        <p className="form-error" role="alert">
          Le chargement de la session a pris trop de temps. Vérifiez votre connexion, puis
          réessayez. Si le problème continue, écrivez-moi via la page Contact.
        </p>
        <InlineLoginForm
          onSubmit={async (email, password) => {
            const res = await signIn(email, password);
            return res.error;
          }}
        />
        <p style={{ marginTop: "1rem" }}>
          <Link to="/contact">Contacter Site AZ</Link>
        </p>
      </EspaceClientShell>
    );
  }

  if (!user) return <PortalLanding />;
  if (isAdminRole(profile?.role)) {
    return (
      <EspaceClientShell>
        <LoadingState label="Redirection vers l’administration…" />
      </EspaceClientShell>
    );
  }
  return <ClientHome />;
}

function EspaceClientShell({ children }: { children: ReactNode }) {
  return (
    <section className="section">
      <div className="container" style={{ maxWidth: "36rem" }}>
        <p className="eyebrow">Accès clients</p>
        <h1>Espace client</h1>
        <p className="lead">Réservé aux clients Site AZ</p>
        <noscript>
          <p className="form-error" role="alert">
            JavaScript est nécessaire pour vous connecter à l’espace client. Activez-le dans votre
            navigateur, ou écrivez-moi via la page Contact.
          </p>
        </noscript>
        {children}
      </div>
    </section>
  );
}

function InlineLoginHint() {
  return (
    <p className="text-muted" style={{ marginTop: "1.25rem" }}>
      Réservé aux clients Site AZ. La page de connexion s’affiche dès que la session est prête — ou{" "}
      <Link to="/espace-client/connexion">ouvrez la connexion maintenant</Link>.
    </p>
  );
}

function InlineLoginForm({
  onSubmit,
}: {
  onSubmit: (email: string, password: string) => Promise<string | null>;
}) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    const err = await onSubmit(email.trim(), password);
    setBusy(false);
    if (err) setError(err);
  }

  return (
    <form className="stack-form" onSubmit={handleSubmit} style={{ marginTop: "1.25rem" }}>
      <p className="text-muted" style={{ marginTop: 0 }}>
        Connectez-vous avec l’e-mail et le mot de passe reçus lors de l’activation de votre compte.
      </p>
      <label>
        E-mail
        <input
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </label>
      <label>
        Mot de passe
        <input
          type="password"
          autoComplete="current-password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </label>
      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
      <button type="submit" className="btn btn-primary" disabled={busy}>
        {busy ? "Connexion…" : "Se connecter"}
      </button>
    </form>
  );
}

function ClientHome() {
  const { profile, signOut } = useAuth();
  const [projects, setProjects] = useState<Project[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const sb = getSupabase();
    if (!sb) return;
    let active = true;
    (async () => {
      const { data, error: err } = await sb
        .from("projects")
        .select("*")
        .order("updated_at", { ascending: false });
      if (!active) return;
      if (err) {
        setError(
          "Impossible de charger vos projets pour le moment. Réessayez plus tard, ou contactez-moi si cela continue.",
        );
      } else setProjects((data as Project[]) ?? []);
      setLoading(false);
    })();
    return () => {
      active = false;
    };
  }, []);

  return (
    <section className="section">
      <div className="container">
        <noscript>
          <p className="form-error" role="alert">
            JavaScript est nécessaire pour afficher vos projets.
          </p>
        </noscript>
        <div className="portal-header">
          <div>
            <p className="eyebrow">Réservé aux clients Site AZ</p>
            <h1>{greetTitle(profile)}</h1>
            <p className="text-muted">
              {profile?.company_name || "Votre espace projet"}
            </p>
          </div>
          <button type="button" className="btn btn-ghost" onClick={() => void signOut()}>
            Déconnexion
          </button>
        </div>

        {loading && <LoadingState label="Chargement de vos projets…" />}
        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}

        {!loading && projects.length === 0 && !error && (
          <p className="text-muted">
            Aucun projet pour le moment. Dès qu’un site est ouvert pour vous, il apparaîtra ici.
          </p>
        )}

        <div className="portal-project-list">
          {projects.map((p) => (
            <Link key={p.id} to={`/espace-client/projet/${p.id}`} className="portal-project-card">
              <h2>{p.title}</h2>
              <p className="text-muted">
                {PROJECT_STATUS_LABELS[p.status as ProjectStatus] ?? p.status}
                {p.offer_tier ? ` · ${offerLabel(p.offer_tier)}` : ""}
              </p>
              <p className="portal-project-card__hint">Voir l’avancement →</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
