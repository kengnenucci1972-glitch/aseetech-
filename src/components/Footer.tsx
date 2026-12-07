import { Link } from "react-router-dom";
import Logo from "./Logo";
import SocialLinks from "./SocialLinks";
import { useLanguage } from "../context/LanguageContext";
import { CONTACTS } from "../data/contacts";
import {
  getLocalizedGroups,
  getDomainsForGroup,
} from "../data/services";

export default function Footer() {
  const { t, lang } = useLanguage();
  const isEn = lang === "en";
  const groups = getLocalizedGroups(lang);
  return (
    <footer className="bg-green-950 text-white">
      {/* Barre supérieure avec CTA */}
      <div className="border-b border-white/10 bg-gradient-to-r from-green-900 to-emerald-900">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-8 sm:px-6 md:flex-row lg:px-8">
          <div className="text-center md:text-left">
            <h3 className="text-xl font-bold">{t.footer.quickContact}</h3>
            <p className="mt-1 text-sm text-green-200">{t.footer.freeQuote}</p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              to="/contact"
              className="rounded-full bg-yellow-400 px-6 py-3 text-sm font-bold text-green-950 transition hover:bg-yellow-300"
            >
              {t.footer.requestQuote}
            </Link>
            <a
              href={`tel:${CONTACTS.phone1Raw}`}
              className="rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              📞 {CONTACTS.phone1}
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 pb-10 pt-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Logo height={56} onWhite />
            <p className="mt-4 text-sm leading-relaxed text-green-200">
              ASEE TECH — African Solar Energy Engineering Technology.{" "}
              {t.footer.tagline2}
            </p>
            <div className="mt-5">
              <p className="mb-3 text-xs font-bold uppercase tracking-wider text-green-300">
                {t.footer.followUs}
              </p>
              <SocialLinks size="sm" variant="light" />
            </div>
          </div>

          {/* Liens rapides */}
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-yellow-400">
              {t.footer.navigation}
            </h3>
            <ul className="space-y-2.5">
              {[
                { label: t.nav.home, path: "/" },
                { label: t.nav.services, path: "/services" },
                { label: t.nav.equipment, path: "/boutique" },
                { label: t.nav.formation, path: "/formation" },
                { label: t.nav.realisations, path: "/realisations" },
                { label: t.nav.brochure, path: "/brochure" },
                { label: t.nav.inscription, path: "/inscription" },
                { label: t.nav.contact, path: "/contact" },
              ].map((l) => (
                <li key={l.path}>
                  <Link to={l.path} className="text-sm text-green-200 transition hover:text-yellow-300">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Groupes de services */}
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-yellow-400">
              {t.footer.domains}
            </h3>
            <ul className="space-y-3">
              {groups.map((g) => {
                const gDomains = getDomainsForGroup(g, lang);
                return (
                  <li key={g.id}>
                    <p className="mb-1 text-xs font-bold uppercase tracking-wider text-green-400">
                      {g.icon} {g.title}
                    </p>
                    <ul className="space-y-1">
                      {gDomains.map((d) => (
                        <li key={d.id}>
                          <Link to={d.path} className="text-sm text-green-200 transition hover:text-yellow-300">
                            {d.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-yellow-400">
              Contact
            </h3>
            <ul className="space-y-3 text-sm text-green-200">
              <li className="flex items-start gap-3">
                <span className="mt-0.5">📍</span>
                <span>
                  {isEn ? CONTACTS.addressEn : CONTACTS.address}
                  <br />
                  {isEn ? CONTACTS.addressDetailEn : CONTACTS.addressDetail}
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-0.5">📞</span>
                <span>
                  {CONTACTS.phone1}
                  <br />
                  {CONTACTS.phone2}
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-0.5">✉️</span>
                <span>{CONTACTS.email}</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-0.5">🕗</span>
                <span>
                  {isEn ? CONTACTS.hoursEn : CONTACTS.hours}
                  <br />
                  {isEn ? CONTACTS.hours2En : CONTACTS.hours2}
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-center text-xs text-green-300 sm:flex-row sm:text-left">
          <p>
            &copy; {new Date().getFullYear()} ASEE TECH — African Solar Energy
            Engineering Technology. {t.footer.rights}
          </p>
          <p>Made with ❤️ in {isEn ? "Yaounde" : "Yaoundé"}, Cameroon</p>
        </div>
      </div>
    </footer>
  );
}
