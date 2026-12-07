import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import Logo from "./Logo";
import LanguageSwitcher from "./LanguageSwitcher";
import { useLanguage } from "../context/LanguageContext";
import {
  getLocalizedGroups,
  getDomainsForGroup,
} from "../data/services";

const mainLinksPaths = [
  { key: "equipment", path: "/boutique" },
  { key: "formation", path: "/formation" },
  { key: "realisations", path: "/realisations" },
  { key: "about", path: "/a-propos" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [servicesMobileOpen, setServicesMobileOpen] = useState(false);
  const [openDomain, setOpenDomain] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { t, lang } = useLanguage();

  const mainLinks = mainLinksPaths.map((l) => ({
    label: t.nav[l.key as keyof typeof t.nav],
    path: l.path,
  }));

  const groups = getLocalizedGroups(lang);

  // Fermer le menu mobile à chaque navigation
  useEffect(() => {
    setMobileOpen(false);
    setServicesMobileOpen(false);
    setOpenDomain(null);
  }, [location.pathname]);

  // Détecter le scroll pour l'ombre
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (path: string) =>
    location.pathname === path || (path !== "/" && location.pathname.startsWith(path))
      ? "text-yellow-400"
      : "text-white hover:text-yellow-300";

  const isServicesActive =
    location.pathname === "/services" ||
    location.pathname.startsWith("/services/");

  return (
    <nav
      className={`sticky top-0 z-50 bg-green-950/95 backdrop-blur transition-shadow ${
        scrolled ? "shadow-xl shadow-green-950/40" : "shadow-md"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <Link to="/" aria-label="ASEE TECH" className="block">
            <Logo height={48} onWhite />
          </Link>

          {/* Desktop Menu */}
          <div className="hidden items-center gap-1 lg:flex">
            <Link
              to="/"
              className={`rounded-md px-3 py-2 text-sm font-semibold transition ${isActive("/")}`}
            >
              {t.nav.home}
            </Link>
            {/* Services dropdown multi-niveaux */}
            <div
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <Link
                to="/services"
                className={`rounded-md px-3 py-2 text-sm font-semibold transition ${
                  isServicesActive
                    ? "text-yellow-400"
                    : "text-white hover:text-yellow-300"
                }`}
              >
                {t.nav.services}
                <svg
                  className={`ml-1 inline h-3.5 w-3.5 transition-transform ${
                    servicesOpen ? "rotate-180" : ""
                  }`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                </svg>
              </Link>

              {/* Méga menu */}
              <div
                className={`absolute left-1/2 top-full w-[680px] -translate-x-1/2 rounded-2xl bg-white p-3 shadow-2xl ring-1 ring-black/5 transition-all ${
                  servicesOpen
                    ? "pointer-events-auto translate-y-2 opacity-100"
                    : "pointer-events-none translate-y-0 opacity-0"
                }`}
              >
                <Link
                  to="/services"
                  className="mb-1 flex items-center justify-between rounded-xl bg-green-50 px-4 py-3 transition hover:bg-green-100"
                >
                  <span className="text-sm font-bold text-green-900">
                    {t.nav.allServices}
                  </span>
                  <span className="rounded-full bg-green-700 px-3 py-0.5 text-xs font-semibold text-white">
                    3 families
                  </span>
                </Link>

                <div className="space-y-3">
                  {groups.map((g) => {
                    const gDomains = getDomainsForGroup(g, lang);
                    return (
                      <div key={g.id} className="rounded-xl p-2 transition hover:bg-green-50">
                        <div className="mb-1 flex items-center gap-2 px-1">
                          <span className="text-sm">{g.icon}</span>
                          <span className="text-xs font-bold uppercase tracking-wider text-green-800">
                            {g.title}
                          </span>
                        </div>
                        <div className="grid grid-cols-2 gap-1">
                          {gDomains.map((d) => (
                            <Link
                              key={d.id}
                              to={d.path}
                              className="flex items-center gap-2 rounded-lg p-1.5 hover:bg-white"
                            >
                              <span
                                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br text-base ${d.bg}`}
                              >
                                {d.icon}
                              </span>
                              <span className="text-[13px] font-semibold text-gray-800 hover:text-green-700">
                                {d.title}
                              </span>
                            </Link>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {mainLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`rounded-md px-3 py-2 text-sm font-semibold transition ${isActive(link.path)}`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/brochure"
              className={`rounded-md px-3 py-2 text-sm font-semibold transition ${isActive("/brochure")}`}
            >
              {t.nav.brochure}
            </Link>
            <Link
              to="/contact"
              className={`rounded-md px-3 py-2 text-sm font-semibold transition ${isActive("/contact")}`}
            >
              {t.nav.contact}
            </Link>

            <Link
              to="/inscription"
              className="ml-2 rounded-full bg-yellow-400 px-5 py-2.5 text-sm font-bold text-green-950 shadow-lg shadow-yellow-400/30 transition hover:bg-yellow-300"
            >
              {t.nav.inscription}
            </Link>
            <LanguageSwitcher compact />
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menu"
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl text-white transition hover:bg-white/10 focus:outline-none lg:hidden"
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-green-950 lg:hidden">
          <div className="max-h-[70vh] space-y-1 overflow-y-auto px-4 pb-6 pt-3">
            <Link
              to="/"
              className="block rounded-lg px-3 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
            >
              {t.nav.home}
            </Link>
            {/* Services mobile */}
            <div>
              <button
                onClick={() => setServicesMobileOpen(!servicesMobileOpen)}
                className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
              >
                {t.nav.services}
                <svg
                  className={`h-4 w-4 transition-transform ${servicesMobileOpen ? "rotate-180" : ""}`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {servicesMobileOpen && (
                <div className="ml-3 space-y-1 border-l-2 border-green-700 pl-3">
                  <Link
                    to="/services"
                    className="block rounded-lg px-3 py-2 text-sm font-medium text-yellow-300 hover:bg-white/10"
                  >
                    {t.nav.allServices}
                  </Link>
                  {groups.map((g) => {
                    const gDomains = getDomainsForGroup(g, lang);
                    return (
                      <div key={g.id} className="mt-2">
                        <p className="px-3 py-1 text-xs font-bold uppercase tracking-wider text-green-400">
                          {g.icon} {g.title}
                        </p>
                        <div className="ml-3 space-y-0.5 border-l-2 border-green-700 pl-3">
                          {gDomains.map((d) => (
                            <div key={d.id}>
                              <button
                                onClick={() => setOpenDomain(openDomain === d.id ? null : d.id)}
                                className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm font-medium text-white hover:bg-white/10"
                              >
                                <span className="flex items-center gap-2">
                                  <span>{d.icon}</span>
                                  {d.title}
                                </span>
                                <svg
                                  className={`h-3.5 w-3.5 transition-transform ${openDomain === d.id ? "rotate-90" : ""}`}
                                  fill="none"
                                  viewBox="0 0 24 24"
                                  stroke="currentColor"
                                >
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                </svg>
                              </button>
                              {openDomain === d.id && (
                                <div className="ml-4 space-y-1 border-l border-green-700 pl-3">
                                  <Link
                                    to={d.path}
                                    className="block rounded-lg px-3 py-1.5 text-sm text-yellow-300 hover:bg-white/10"
                                  >
                                    {t.nav.overview}
                                  </Link>
                                  {d.subPages.map((sp) => (
                                    <Link
                                      key={sp.path}
                                      to={sp.path}
                                      className="block rounded-lg px-3 py-1.5 text-sm text-white hover:bg-white/10"
                                    >
                                      {sp.title}
                                    </Link>
                                  ))}
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {[...mainLinks, { label: t.nav.brochure, path: "/brochure" }, { label: t.nav.contact, path: "/contact" }].map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="block rounded-lg px-3 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
              >
                {link.label}
              </Link>
            ))}

            <Link
              to="/inscription"
              className="mt-3 block rounded-full bg-yellow-400 px-4 py-3 text-center text-sm font-bold text-green-950"
            >
              {t.nav.inscription}
            </Link>
            <div className="mt-3 flex justify-center">
              <LanguageSwitcher />
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
