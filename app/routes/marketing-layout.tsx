import { Outlet, useLocation } from "react-router";
import { BackToTop } from "~/components/BackToTop";
import { SiteFooter } from "~/components/SiteFooter";
import { SiteHeader } from "~/components/SiteHeader";
import { SoftLaunchBanner } from "~/components/SoftLaunchBanner";

export default function MarketingLayout() {
  const { pathname } = useLocation();
  const isAdmin = pathname.startsWith("/admin");
  const isDemoShell =
    pathname.startsWith("/demos/") || pathname.startsWith("/demo/");
  const showPublicChrome = !isAdmin && !isDemoShell;

  return (
    <>
      <a className="skip-link" href="#contenu-principal">
        Aller au contenu
      </a>
      {showPublicChrome && <SoftLaunchBanner />}
      {showPublicChrome && <SiteHeader />}
      <div
        id="contenu-principal"
        className={`page-main${isAdmin ? " page-main--admin" : ""}`}
        tabIndex={-1}
      >
        <Outlet />
      </div>
      {showPublicChrome && <SiteFooter />}
      {showPublicChrome && <BackToTop />}
    </>
  );
}
