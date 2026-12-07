import { Link } from "react-router-dom";
import ServiceLayout from "../../components/ServiceLayout";
import FaqAccordion from "../../components/FaqAccordion";
import { useLanguage } from "../../context/LanguageContext";
import { getDomain } from "../../data/services";
import { genieCivilFaqs, getFaqs } from "../../data/faqs";

const domain = getDomain("genie-civil")!;

const subCards = [
  {
    path: "/services/genie-civil/construction",
    title: "Construction",
    titleEn: "Construction",
    icon: "🏢",
    desc: "Bâtiments neufs du R+1 au R+4 : fondations, poteaux, planchers, maçonnerie et toiture. Suivi de chantier rigoureux.",
    descEn: "New buildings R+1 to R+4: foundations, columns, floors, masonry and roofing. Rigorous site management.",
    items: ["Fondations", "Gros œuvre béton", "Toiture", "Clé en main"],
    itemsEn: ["Foundations", "Concrete structure", "Roofing", "Turnkey"],
  },
  {
    path: "/services/genie-civil/renovation",
    title: "Rénovation",
    titleEn: "Renovation",
    icon: "🛠️",
    desc: "Réhabilitation complète ou partielle de bâtiments existants : structure, étanchéité, second œuvre et finitions.",
    descEn: "Complete or partial rehabilitation of existing buildings: structure, waterproofing, fittings and finishes.",
    items: ["Réhabilitation", "Extension", "Étanchéité", "Second œuvre"],
    itemsEn: ["Rehabilitation", "Extension", "Waterproofing", "Fittings"],
  },
  {
    path: "/services/genie-civil/amenagement",
    title: "Aménagement",
    titleEn: "Fitting-out",
    icon: "🪑",
    desc: "Aménagement intérieur et extérieur : cloisons, carrelage, peinture, plafonds, terrasses et abords.",
    descEn: "Indoor and outdoor fitting-out: partitions, tiling, painting, ceilings, terraces and surroundings.",
    items: ["Cloisons & plafonds", "Carrelage", "Peinture", "Terrasses"],
    itemsEn: ["Partitions & ceilings", "Tiling", "Painting", "Terraces"],
  },
];

const expertise = [
  { icon: "📐", title: "Études & plans", titleEn: "Studies & plans", desc: "Étude technique, plans d'exécution et devis détaillé avant le démarrage.", descEn: "Technical study, execution plans and detailed quote before starting." },
  { icon: "🏗️", title: "Gros œuvre", titleEn: "Structural work", desc: "Fondations, béton armé, élévation des murs et planchers réalisés par des équipes qualifiées.", descEn: "Foundations, reinforced concrete, walls and floors built by qualified teams." },
  { icon: "🎨", title: "Second œuvre", titleEn: "Fittings", desc: "Électricité, plomberie, carrelage, menuiserie, peinture : la finition complète.", descEn: "Electricity, plumbing, tiling, carpentry, painting: the complete finish." },
  { icon: "📋", title: "Suivi de chantier", titleEn: "Site monitoring", desc: "Planning, contrôle qualité et reporting régulier pour un résultat conforme.", descEn: "Scheduling, quality control and regular reporting for a compliant result." },
];

export default function GenieCivilPage() {
  const { lang } = useLanguage();
  const isEn = lang === "en";
  const title = isEn ? domain.titleEn : domain.title;
  const faqs = getFaqs(genieCivilFaqs, lang);

  const page = {
    fr: {
      introTitle: "Bâtir avec sérieux et expertise",
      expertiseTitle: "Notre expertise de A à Z",
      faq: "Questions fréquentes sur le génie civil",
      faqSub: "Délais, devis, garanties : les réponses à vos questions.",
      cta: "Discuter de votre projet",
      learn: "En savoir plus",
    },
    en: {
      introTitle: "Building with rigor and expertise",
      expertiseTitle: "Our expertise from A to Z",
      faq: "Frequently asked questions about civil engineering",
      faqSub: "Timelines, quotes, warranties: the answers to your questions.",
      cta: "Discuss your project",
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
          <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-stone-600 to-stone-900 text-4xl shadow-lg">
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
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-stone-100 text-3xl">{sc.icon}</div>
            <h3 className="text-xl font-bold text-gray-900">{isEn ? sc.titleEn : sc.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-gray-600">{isEn ? sc.descEn : sc.desc}</p>
            <ul className="mt-4 space-y-1.5">
              {(isEn ? sc.itemsEn : sc.items).map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm text-gray-600">
                  <svg className="h-4 w-4 shrink-0 text-stone-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-stone-700 transition group-hover:text-stone-500">
              {page.learn}
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </span>
          </Link>
        ))}
      </div>

      <div className="mt-16">
        <h2 className="text-center text-2xl font-bold text-gray-900">{page.expertiseTitle}</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {expertise.map((e) => (
            <div key={e.title} className="rounded-xl bg-white p-6 text-center shadow-sm">
              <div className="mx-auto mb-3 text-4xl">{e.icon}</div>
              <h3 className="font-bold text-gray-900">{isEn ? e.titleEn : e.title}</h3>
              <p className="mt-1 text-sm text-gray-500">{isEn ? e.descEn : e.desc}</p>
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
        <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-stone-800 px-8 py-4 font-bold text-white shadow-lg transition hover:bg-stone-700">
          {page.cta}
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </Link>
      </div>
    </ServiceLayout>
  );
}
