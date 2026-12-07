import { Link } from "react-router-dom";
import ServiceLayout from "../../components/ServiceLayout";
import FaqAccordion from "../../components/FaqAccordion";
import { useLanguage } from "../../context/LanguageContext";
import { getDomain } from "../../data/services";
import { froidFaqs, getFaqs } from "../../data/faqs";

const domain = getDomain("froid")!;

const subCards = [
  {
    path: "/services/froid/installation",
    title: "Installation de Climatiseurs",
    titleEn: "AC Installation",
    icon: "🌬️",
    desc: "Pose professionnelle de climatiseurs split, multi-split et cassettes avec raccordement frigorifique et électrique soigné.",
    descEn: "Professional installation of split, multi-split and cassette AC units with careful cooling and electrical connection.",
    items: ["Split mural", "Multi-split", "Cassette", "Gainable"],
    itemsEn: ["Wall split", "Multi-split", "Cassette", "Ducted"],
  },
  {
    path: "/services/froid/maintenance",
    title: "Entretien & Maintenance",
    titleEn: "Maintenance & Service",
    icon: "🧼",
    desc: "Nettoyage des filtres, contrôle des fluides, révision complète : prolongez la durée de vie et l'efficacité de vos appareils.",
    descEn: "Filter cleaning, fluid checks, full servicing: extend the life and efficiency of your units.",
    items: ["Nettoyage complet", "Contrôle gaz", "Désinfection", "Contrat annuel"],
    itemsEn: ["Full cleaning", "Gas check", "Disinfection", "Annual contract"],
  },
  {
    path: "/services/froid/depannage",
    title: "Dépannage Frigorifique",
    titleEn: "Cooling Repairs",
    icon: "🧊",
    desc: "Réparation en urgence des pannes de climatisation et de froid : fuites, compresseurs, cartes électroniques.",
    descEn: "Emergency repair of AC and cooling faults: leaks, compressors, electronic boards.",
    items: ["Fuite de gaz", "Compresseur", "Carte électronique", "Urgence"],
    itemsEn: ["Gas leak", "Compressor", "Electronic board", "Emergency"],
  },
];

const conseils = [
  { icon: "🌡️", title: "Confort optimal", titleEn: "Optimal comfort", desc: "Une température agréable dans toutes vos pièces, toute l'année.", descEn: "A pleasant temperature in all your rooms, all year round." },
  { icon: "⚡", title: "Économie d'énergie", titleEn: "Energy savings", desc: "Des appareils bien entretenus consomment jusqu'à 20% moins d'énergie.", descEn: "Well-maintained units use up to 20% less energy." },
  { icon: "💨", title: "Air sain", titleEn: "Healthy air", desc: "Filtres propres = air de meilleure qualité pour votre santé.", descEn: "Clean filters = better quality air for your health." },
  { icon: "🕰️", title: "Longue durée de vie", titleEn: "Long lifespan", desc: "Un entretien régulier double la durée de vie de votre climatiseur.", descEn: "Regular maintenance doubles your AC's lifespan." },
];

export default function FroidPage() {
  const { lang } = useLanguage();
  const isEn = lang === "en";
  const title = isEn ? domain.titleEn : domain.title;
  const faqs = getFaqs(froidFaqs, lang);

  const page = {
    fr: {
      introTitle: "Le froid et la climatisation à votre service",
      whyTitle: "Pourquoi entretenir votre climatisation ?",
      faq: "Questions fréquentes sur le froid & la climatisation",
      faqSub: "Puissance, entretien, pannes : toutes les réponses.",
      cta: "Demander une intervention",
      learn: "En savoir plus",
    },
    en: {
      introTitle: "Cooling and air conditioning at your service",
      whyTitle: "Why maintain your air conditioning?",
      faq: "Frequently asked questions about cooling & AC",
      faqSub: "Power, maintenance, faults: all the answers.",
      cta: "Request a service",
      learn: "Learn more",
    },
  }[lang];

  return (
    <ServiceLayout domain={domain} title={title}>
      <div className="mb-12 text-center">
        {domain.image && (
          <div className="relative mx-auto mb-6 h-56 w-full max-w-3xl overflow-hidden rounded-3xl shadow-lg sm:h-64">
            <img
              src={domain.image}
              alt={title}
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
            <span className="absolute bottom-4 left-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/20 text-3xl shadow-inner backdrop-blur-sm">
              {domain.icon}
            </span>
          </div>
        )}
        {!domain.image && (
          <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500 to-cyan-900 text-4xl shadow-lg">
            {domain.icon}
          </div>
        )}
        <h2 className="text-3xl font-bold text-gray-900">{page.introTitle}</h2>
        <p className="mx-auto mt-4 max-w-3xl text-lg leading-relaxed text-gray-600">
          {isEn ? domain.descriptionEn : domain.description}
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-3">
        {subCards.map((sc) => (
          <Link key={sc.path} to={sc.path} className="group flex flex-col rounded-xl bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-cyan-50 text-3xl">{sc.icon}</div>
            <h3 className="text-xl font-bold text-gray-900">{isEn ? sc.titleEn : sc.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-gray-600">{isEn ? sc.descEn : sc.desc}</p>
            <ul className="mt-4 space-y-1.5">
              {(isEn ? sc.itemsEn : sc.items).map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm text-gray-600">
                  <svg className="h-4 w-4 shrink-0 text-cyan-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-cyan-700 transition group-hover:text-cyan-500">
              {page.learn}
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </span>
          </Link>
        ))}
      </div>

      <div className="mt-16">
        <h2 className="text-center text-2xl font-bold text-gray-900">{page.whyTitle}</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {conseils.map((c) => (
            <div key={c.title} className="rounded-xl bg-white p-6 text-center shadow-sm">
              <div className="mx-auto mb-3 text-4xl">{c.icon}</div>
              <h3 className="font-bold text-gray-900">{isEn ? c.titleEn : c.title}</h3>
              <p className="mt-1 text-sm text-gray-500">{isEn ? c.descEn : c.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-20">
        <FaqAccordion
          title={page.faq}
          subtitle={page.faqSub}
          items={faqs}
        />
      </div>

      <div className="mt-12 text-center">
        <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-cyan-700 px-8 py-4 font-bold text-white shadow-lg transition hover:bg-cyan-600">
          {page.cta}
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </Link>
      </div>
    </ServiceLayout>
  );
}
