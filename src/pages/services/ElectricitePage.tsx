import { Link } from "react-router-dom";
import ServiceLayout from "../../components/ServiceLayout";
import FaqAccordion from "../../components/FaqAccordion";
import { useLanguage } from "../../context/LanguageContext";
import { getDomain } from "../../data/services";
import { electriciteFaqs, getFaqs } from "../../data/faqs";

const domain = getDomain("electricite")!;

const subCards = [
  {
    path: "/services/electricite/batiment",
    title: "Électricité Bâtiment",
    titleEn: "Building Electricity",
    icon: "🏠",
    desc: "Installation électrique complète pour maisons, appartements, bureaux et commerces. Tableaux, câblage, éclairage, prises et mise à la terre.",
    descEn: "Complete electrical installation for homes, apartments, offices and shops. Panels, wiring, lighting, sockets and earthing.",
    items: ["Résidentiel", "Commercial", "Éclairage design", "Mise aux normes"],
    itemsEn: ["Residential", "Commercial", "Design lighting", "Code compliance"],
  },
  {
    path: "/services/electricite/industriel",
    title: "Électricité Industrielle",
    titleEn: "Industrial Electricity",
    icon: "🏭",
    desc: "Installations électriques pour usines, ateliers et sites de production : armoires, câblage triphasé, moteurs et automatismes.",
    descEn: "Electrical installations for factories, workshops and production sites: switchboards, three-phase wiring, motors and automation.",
    items: ["Triphasé & armoires", "Automatismes", "Moteurs industriels", "Diagnostic réseaux"],
    itemsEn: ["Three-phase & switchboards", "Automation", "Industrial motors", "Network diagnostics"],
  },
  {
    path: "/services/electricite/depannage",
    title: "Dépannage & Maintenance",
    titleEn: "Troubleshooting & Maintenance",
    icon: "🔧",
    desc: "Intervention rapide en cas de panne, court-circuit ou coupure. Contrats d'entretien préventif pour vos installations.",
    descEn: "Rapid response for faults, short circuits or outages. Preventive maintenance contracts for your installations.",
    items: ["Urgences 24h/24", "Diagnostic", "Contrats d'entretien", "Mise en sécurité"],
    itemsEn: ["24/7 emergencies", "Diagnostics", "Maintenance contracts", "Safety upgrades"],
  },
];

const domaines = [
  { icon: "🛡️", title: "Sécurité des personnes", titleEn: "People safety", desc: "Protections différentielles, mise à la terre et conformité aux normes NF C 15-100.", descEn: "Differential protection, earthing and compliance with NF C 15-100 standards." },
  { icon: "⚙️", title: "Fiabilité", titleEn: "Reliability", desc: "Des installations dimensionnées pour vos besoins, avec des matériaux de qualité.", descEn: "Installations sized for your needs, with quality materials." },
  { icon: "💡", title: "Éclairage performant", titleEn: "Efficient lighting", desc: "Solutions LED économes et design pour tous vos espaces.", descEn: "Energy-saving, stylish LED solutions for all your spaces." },
  { icon: "📈", title: "Évolutivité", titleEn: "Scalability", desc: "Des installations pensées pour s'adapter à vos projets futurs.", descEn: "Installations designed to adapt to your future projects." },
];

export default function ElectricitePage() {
  const { lang } = useLanguage();
  const isEn = lang === "en";
  const title = isEn ? domain.titleEn : domain.title;
  const faqs = getFaqs(electriciteFaqs, lang);

  const page = {
    fr: {
      introTitle: "L'électricité, de la maison à l'usine",
      commitments: "Nos engagements",
      faq: "Questions fréquentes sur l'électricité",
      faqSub: "Sécurité, normes, coûts : tout ce qu'il faut savoir.",
      cta: "Demander un devis électrique",
      learn: "En savoir plus",
    },
    en: {
      introTitle: "Electricity, from home to factory",
      commitments: "Our commitments",
      faq: "Frequently asked questions about electricity",
      faqSub: "Safety, standards, costs: everything you need to know.",
      cta: "Request an electrical quote",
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
          <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-blue-800 text-4xl shadow-lg">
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
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 text-3xl">{sc.icon}</div>
            <h3 className="text-xl font-bold text-gray-900">{isEn ? sc.titleEn : sc.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-gray-600">{isEn ? sc.descEn : sc.desc}</p>
            <ul className="mt-4 space-y-1.5">
              {(isEn ? sc.itemsEn : sc.items).map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm text-gray-600">
                  <svg className="h-4 w-4 shrink-0 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-blue-600 transition group-hover:text-blue-500">
              {page.learn}
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </span>
          </Link>
        ))}
      </div>

      <div className="mt-16">
        <h2 className="text-center text-2xl font-bold text-gray-900">{page.commitments}</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {domaines.map((d) => (
            <div key={d.title} className="rounded-xl bg-white p-6 text-center shadow-sm">
              <div className="mx-auto mb-3 text-4xl">{d.icon}</div>
              <h3 className="font-bold text-gray-900">{isEn ? d.titleEn : d.title}</h3>
              <p className="mt-1 text-sm text-gray-500">{isEn ? d.descEn : d.desc}</p>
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
        <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-blue-700 px-8 py-4 font-bold text-white shadow-lg transition hover:bg-blue-600">
          {page.cta}
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </Link>
      </div>
    </ServiceLayout>
  );
}
