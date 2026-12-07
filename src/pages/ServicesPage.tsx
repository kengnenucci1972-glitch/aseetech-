import { Link } from "react-router-dom";
import ScrollReveal from "../components/ScrollReveal";
import { useLanguage } from "../context/LanguageContext";
import {
  getLocalizedGroups,
  getDomainsForGroup,
} from "../data/services";

export default function ServicesPage() {
  const { lang, t } = useLanguage();
  const groups = getLocalizedGroups(lang);

  const content = {
    fr: {
      pageTitle: "Des services complets, page par page",
      pageSubtitle: "Explorez nos trois familles d'expertise et leurs domaines détaillés : prestations, solutions, étapes et questions fréquentes.",
      headerTitle: "Nos Services",
      headerSubtitle: "Des solutions complètes et sur mesure pour tous vos projets techniques à Yaoundé et dans toute la région.",
      discover: "Découvrir le domaine",
      domainPage: "Page du domaine",
      requestQuote: "Demander un devis",
      otherServices: "Nos autres prestations",
      sellEquipment: "Vente d'équipements",
      sellEquipDesc: "Panneaux, onduleurs, batteries, lampadaires, pompes, climatiseurs, caméras et accessoires de qualité professionnelle.",
      seeEquipment: "Voir les équipements",
      training: "Formation présentielle & pratique",
      trainingDesc: "Formez-vous aux métiers de l'énergie solaire, de l'électricité, de la climatisation et de la sécurité. Théorie + pratique sur matériel réel.",
      discoverTrainings: "Découvrir les formations",
    },
    en: {
      pageTitle: "Complete services, page by page",
      pageSubtitle: "Explore our three expertise families and their detailed domains: services, solutions, steps and frequently asked questions.",
      headerTitle: "Our Services",
      headerSubtitle: "Complete, tailor-made solutions for all your technical projects in Yaounde and the whole region.",
      discover: "Discover the domain",
      domainPage: "Domain page",
      requestQuote: "Request a quote",
      otherServices: "Our other services",
      sellEquipment: "Equipment sales",
      sellEquipDesc: "Panels, inverters, batteries, streetlights, pumps, air conditioners, cameras and professional-grade accessories.",
      seeEquipment: "See equipment",
      training: "Hands-on & practical training",
      trainingDesc: "Train in solar energy, electricity, air conditioning and security trades. Theory + practice on real equipment.",
      discoverTrainings: "Discover trainings",
    },
  }[lang];

  return (
    <div>
      {/* Header */}
      <section className="relative overflow-hidden bg-green-950 py-20">
        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-yellow-400/10 blur-3xl" />
        <div className="absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-emerald-400/10 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-yellow-400">
            {t.services.expertise}
          </span>
          <h1 className="mt-3 text-4xl font-bold text-white sm:text-5xl">
            {content.headerTitle}
          </h1>
          <p className="mx-auto mt-4 max-w-3xl text-lg text-green-100">
            {content.headerSubtitle}
          </p>
        </div>
      </section>

      {/* Groupes de domaines */}
      <section className="bg-gray-50 py-20">
        <div className="mx-auto max-w-7xl space-y-16 px-4 sm:px-6 lg:px-8">
          {groups.map((g) => {
            const gDomains = getDomainsForGroup(g, lang);
            return (
              <ScrollReveal key={g.id}>
                <div className="overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm">
                  {/* En-tête du groupe */}
                  <div className={`flex flex-col gap-3 bg-gradient-to-r ${g.bg} px-6 py-6 md:flex-row md:items-center md:justify-between`}>
                    <div className="flex items-center gap-4">
                      <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/20 text-3xl backdrop-blur-sm">
                        {g.icon}
                      </span>
                      <div>
                        <h3 className="text-2xl font-bold text-white">{g.title}</h3>
                        <p className="text-sm text-white/80">{g.tagline}</p>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 md:p-8">
                    <p className="text-lg leading-relaxed text-gray-600">{g.description}</p>

                    {/* Domaines du groupe */}
                    <div className="mt-8 space-y-8">
                      {gDomains.map((domain) => (
                        <div
                          key={domain.id}
                          className={`flex flex-col items-center gap-8 ${
                            gDomains.indexOf(domain) % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                          }`}
                        >
                          {/* Panneau icône / photo */}
                          <div
                            className={`relative flex h-64 w-full shrink-0 items-end overflow-hidden rounded-3xl shadow-lg sm:h-72 lg:w-4/12 ${
                              domain.image ? "" : `bg-gradient-to-br ${domain.bg} items-center justify-center`
                            }`}
                          >
                            {domain.image && (
                              <>
                                <img
                                  src={domain.image}
                                  alt={domain.title}
                                  loading="lazy"
                                  className="absolute inset-0 h-full w-full object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                              </>
                            )}
                            {!domain.image && (
                              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-white/10 blur-2xl" />
                            )}
                            <div className="relative w-full px-6 pb-6 text-center">
                              <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/20 text-3xl shadow-inner backdrop-blur-sm">
                                {domain.icon}
                              </div>
                              <h4 className="text-xl font-bold text-white drop-shadow-md">{domain.title}</h4>
                              <p className="mt-1 text-sm text-white/90 drop-shadow-md">{domain.tagline}</p>
                            </div>
                          </div>


                          {/* Contenu */}
                          <div className="w-full lg:w-8/12">
                            <p className="leading-relaxed text-gray-600">{domain.description}</p>
                            <div className="mt-4 grid gap-3 sm:grid-cols-3">
                              {domain.subPages.map((sp) => (
                                <Link
                                  key={sp.path}
                                  to={sp.path}
                                  className="group rounded-xl border border-gray-200 bg-gray-50 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-green-300 hover:bg-white hover:shadow-md"
                                >
                                  <div className="mb-2 text-2xl transition-transform group-hover:scale-110">{sp.icon}</div>
                                  <h5 className="text-sm font-bold text-gray-900 group-hover:text-green-700">{sp.title}</h5>
                                  <p className="mt-0.5 text-xs text-gray-500">{sp.short}</p>
                                </Link>
                              ))}
                            </div>
                            <div className="mt-4 flex flex-wrap gap-3">
                              <Link
                                to={domain.path}
                                className="inline-flex items-center gap-2 rounded-full bg-green-700 px-5 py-2.5 text-sm font-semibold text-white shadow-md transition hover:bg-green-600"
                              >
                                {content.domainPage}
                                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                </svg>
                              </Link>
                              <Link
                                to="/contact"
                                className="inline-flex items-center gap-2 rounded-full border-2 border-green-700 px-5 py-2.5 text-sm font-semibold text-green-700 transition hover:bg-green-50"
                              >
                                {content.requestQuote}
                              </Link>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </section>

      {/* Autres prestations */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <h2 className="text-center text-3xl font-bold text-gray-900">
              {content.otherServices}
            </h2>
          </ScrollReveal>
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            <ScrollReveal>
              <Link
                to="/boutique"
                className="group flex h-full items-center gap-6 rounded-3xl border border-green-100 bg-gradient-to-br from-green-50 to-emerald-50 p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <span className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-white text-4xl shadow-md transition-transform group-hover:scale-110">
                  🛒
                </span>
                <div>
                  <h3 className="text-xl font-bold text-green-900">{content.sellEquipment}</h3>
                  <p className="mt-2 leading-relaxed text-gray-600">{content.sellEquipDesc}</p>
                  <span className="mt-3 inline-flex items-center gap-1 font-semibold text-green-700">
                    {content.seeEquipment}
                    <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </span>
                </div>
              </Link>
            </ScrollReveal>
            <ScrollReveal delay={120}>
              <Link
                to="/formation"
                className="group flex h-full items-center gap-6 rounded-3xl border border-green-100 bg-gradient-to-br from-green-50 to-emerald-50 p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <span className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-white text-4xl shadow-md transition-transform group-hover:scale-110">
                  🎓
                </span>
                <div>
                  <h3 className="text-xl font-bold text-green-900">{content.training}</h3>
                  <p className="mt-2 leading-relaxed text-gray-600">{content.trainingDesc}</p>
                  <span className="mt-3 inline-flex items-center gap-1 font-semibold text-green-700">
                    {content.discoverTrainings}
                    <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </span>
                </div>
              </Link>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
}
