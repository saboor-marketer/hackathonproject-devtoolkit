import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Header } from "./Header";
import { Footer } from "./Footer";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function BackgroundDecor() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-app" />
      <div
        className="absolute -top-44 left-1/2 h-[580px] w-[920px] max-w-[140vw] -translate-x-1/2 rounded-full blur-[140px]"
        style={{ background: "radial-gradient(closest-side, var(--glow-blue), transparent)" }}
      />
      <div
        className="absolute -right-44 top-[28%] h-[480px] w-[480px] rounded-full blur-[130px]"
        style={{ background: "radial-gradient(closest-side, var(--glow-purple), transparent)" }}
      />
      <div
        className="absolute -left-52 top-[62%] h-[440px] w-[440px] rounded-full blur-[140px]"
        style={{ background: "radial-gradient(closest-side, var(--glow-blue), transparent)", opacity: 0.65 }}
      />
      <div className="bg-app-grid mask-radial-hero absolute inset-0" />
    </div>
  );
}

export function Layout() {
  return (
    <div className="relative flex min-h-screen flex-col">
      <BackgroundDecor />
      <ScrollToTop />
      <Header />
      <main className="flex-1 pt-16 lg:pt-[72px]">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
