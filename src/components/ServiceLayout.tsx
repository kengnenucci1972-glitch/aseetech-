import { ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { ServiceDomain } from "../data/services";
import { useLanguage } from "../context/LanguageContext";

interface ServiceLayoutProps {
  domain: ServiceDomain;
  title: string;
  children: ReactNode;
}

export default function ServiceLayout({
  domain,
  title,
  children,
}: ServiceLayoutProps) {
  const location = useLocation();
  const { lang, t } = useLanguage();

  return (
    <div>
      {/* Header */}
      <section className={`relative overflow-hidden ${domain.image ? "" : `bg-gradient-to-br ${domain.bg}`} py-16`}>
        {domain.image && (
          <>
            <img
              src={domain.image}
              alt={title}
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-black/0" />
          </>
        )}
        {!domain.image && (
          <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/10 blur-3xl" />
        )}
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav className="mb-4 flex flex-wrap items-center gap-2 text-sm text-white/70">
            <Link to="/" className="transition hover:text-white">{t.nav.home}</Link>
            <span>/</span>
            <Link to="/services" className="transition hover:text-white">{t.nav.services}</Link>
            <span>/</span>
            <span className="font-medium text-white">{title}</span>
          </nav>
          <div className="flex items-center gap-4">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/15 text-3xl shadow-inner backdrop-blur-sm">
              {domain.icon}
            </span>
            <div>
              <h1 className="text-3xl font-bold text-white drop-shadow-md sm:text-4xl">{title}</h1>
              <p className="mt-1 text-sm text-white/90 drop-shadow-md">
                {lang === "en" ? domain.taglineEn : domain.tagline}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Sous-navigation */}
      <section className="sticky top-20 z-30 border-b border-gray-200 bg-white/95 backdrop-blur">
        <div className="mx-auto max-w-7xl overflow-x-auto px-4 sm:px-6 lg:px-8">
          <div className="flex min-w-max items-center gap-1 py-3">
            <Link
              to={domain.path}
              className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition ${
                location.pathname === domain.path
                  ? "bg-green-700 text-white shadow-md"
                  : "text-gray-600 hover:bg-green-50 hover:text-green-700"
              }`}
            >
              {t.nav.overview}
            </Link>
            {domain.subPages.map((sp) => (
              <Link
                key={sp.path}
                to={sp.path}
                className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition ${
                  location.pathname === sp.path
                    ? "bg-green-700 text-white shadow-md"
                    : "text-gray-600 hover:bg-green-50 hover:text-green-700"
                }`}
              >
                {sp.icon}{" "}
                {lang === "en" ? sp.titleEn : sp.title}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Contenu */}
      <section className="bg-gray-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">{children}</div>
      </section>
    </div>
  );
}
