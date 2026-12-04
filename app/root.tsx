import type { ReactNode } from "react";
import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "react-router";
import appStyles from "./app.css?url";
import { BRAND_TITLE } from "~/lib/brand";
import { criticalFontLinks } from "~/lib/fonts";
import { publicUrl } from "~/lib/publicUrl";

export const links = () => [
  { rel: "icon", href: publicUrl("favicon.png"), type: "image/png", sizes: "32x32" },
  { rel: "icon", href: publicUrl("favicon-48.png"), type: "image/png", sizes: "48x48" },
  { rel: "apple-touch-icon", href: publicUrl("brand/apple-touch-icon.png"), sizes: "180x180" },
  ...criticalFontLinks,
  { rel: "stylesheet", href: appStyles },
];

export const meta = () => [
  { charSet: "utf-8" },
  { name: "viewport", content: "width=device-width, initial-scale=1" },
  { title: BRAND_TITLE },
  { name: "robots", content: "noindex, nofollow" },
  { name: "googlebot", content: "noindex" },
];

export function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <head>
        <meta charSet="utf-8" />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}

export function ErrorBoundary({ error }: { error: unknown }) {
  let message = "Une erreur est survenue.";
  let details = "Rechargez la page ou revenez à l’accueil.";
  if (isRouteErrorResponse(error)) {
    message = error.status === 404 ? "Page introuvable" : `Erreur ${error.status}`;
    details = error.statusText || details;
  }
  return (
    <main className="container section">
      <h1>{message}</h1>
      <p className="text-muted">{details}</p>
      <p>
        <a href={import.meta.env.BASE_URL || "/"}>Retour à l’accueil</a>
      </p>
    </main>
  );
}
