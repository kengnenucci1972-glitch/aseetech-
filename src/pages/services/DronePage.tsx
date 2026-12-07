import { Link } from "react-router-dom";
import ServiceLayout from "../../components/ServiceLayout";
import FaqAccordion from "../../components/FaqAccordion";
import { useLanguage } from "../../context/LanguageContext";
import { getDomain } from "../../data/services";
import { droneFaqs, getFaqs } from "../../data/faqs";

const domain = getDomain("drone")!;

const subCards = [
  {
    path: "/services/drone/cartographie",
    title: "Cartographie Aérienne",
    titleEn: "Aerial Mapping",
    icon: "🗺️",
    desc: "Plans topographiques, orthophotos haute résolution et mesures précises de vos terrains grâce à la photogrammétrie par drone.",
    descEn: "Topographic plans, high-resolution orthophotos and precise land measurements using drone photogrammetry.",
    items: ["Levés topographiques", "Orthophotos HD", "Courbes de niveau", "Superficies exactes"],
    itemsEn: ["Topographic surveys", "HD orthophotos", "Contour lines", "Exact areas"],
  },
  {
    path: "/services/drone/inspection",
    title: "Inspection par Drone",
    titleEn: "Drone Inspection",
    icon: "🔍",
    desc: "Inspection thermique et visuelle des toitures, panneaux solaires et infrastructures sans échafaudage, rapidement et en toute sécurité.",
    descEn: "Thermal and visual inspection of roofs, solar panels and infrastructure without scaffolding, quickly and safely.",
    items: ["Toitures & panneaux solaires", "Caméra thermique", "Lignes électriques", "Zones difficiles d'accès"],
    itemsEn: ["Roofs & solar panels", "Thermal camera", "Power lines", "Hard-to-reach areas"],
  },
  {
    path: "/services/drone/surveillance",
    title: "Suivi de Chantier",
    titleEn: "Site Monitoring",
    icon: "📡",
    desc: "Suivi aérien régulier de vos chantiers : progression des travaux, volumes de terrassement et modèles 3D de votre projet.",
    descEn: "Regular aerial monitoring of your sites: work progress, earthwork volumes and 3D models of your project.",
    items: ["Progression des travaux", "Volumes de terrassement", "Modèles 3D", "Rapports photographiques"],
    itemsEn: ["Work progress", "Earthwork volumes", "3D models", "Photo reports"],
  },
];

const avantages = [
  { icon: "⚡", title: "Rapidité", titleEn: "Speed", desc: "Des relevés complets en quelques heures au lieu de plusieurs jours.", descEn: "Complete surveys in hours instead of days." },
  { icon: "🎯", title: "Précision", titleEn: "Precision", desc: "Mesures centimétriques grâce à la photogrammétrie et au GPS.", descEn: "Centimeter-level measurements using photogrammetry and GPS." },
  { icon: "🛡️", title: "Sécurité", titleEn: "Safety", desc: "Zéro risque : pas d'échafaudage ni d'exposition en hauteur.", descEn: "Zero risk: no scaffolding or exposure at height." },
  { icon: "💰", title: "Économies", titleEn: "Savings", desc: "Réduisez les coûts d'étude et d'inspection de vos projets.", descEn: "Reduce study and inspection costs for your projects." },
];

export default function DronePage() {
  const { lang } = useLanguage();
  const isEn = lang === "en";
  const title = isEn ? domain.titleEn : domain.title;
  const faqs = getFaqs(droneFaqs, lang);

  const page = {
    fr: {
      introTitle: "La précision vue du ciel",
      avantagesTitle: "Pourquoi utiliser un drone ?",
      stepsTitle: "Notre démarche en 4 étapes",
      stepsList: [
        { t: "Plan de vol", d: "Définition de la zone et du plan de vol adapté." },
        { t: "Acquisition", d: "Vols et prises de vues aériennes (visuelles ou thermiques)." },
        { t: "Traitement", d: "Assemblage des données et génération des livrables." },
        { t: "Livraison", d: "Remise des plans, cartes et rapports d'inspection." },
      ],
      faq: "Questions fréquentes sur la géomatique par drone",
      faqSub: "Cartographie, inspection, réglementation : les réponses à vos questions.",
      cta: "Demander une étude par drone",
      learn: "En savoir plus",
    },
    en: {
      introTitle: "Precision from above",
      avantagesTitle: "Why use a drone?",
      stepsTitle: "Our 4-step process",
      stepsList: [
        { t: "Flight plan", d: "Defining the area and the suitable flight plan." },
        { t: "Acquisition", d: "Flights and aerial captures (visual or thermal)." },
        { t: "Processing", d: "Data assembly and deliverables generation." },
        { t: "Delivery", d: "Delivery of plans, maps and inspection reports." },
      ],
      faq: "Frequently asked questions about drone geomatics",
      faqSub: "Mapping, inspection, regulations: the answers to your questions.",
      cta: "Request a drone study",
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
          <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-500 to-emerald-800 text-4xl shadow-lg">
            {domain.icon}
          </div>
        )}
        <h2 className="text-3xl font-bold text-gray-900">{page.introTitle}</h2>
        <p className="mx-auto mt-4 max-w-3xl text-lg leading-relaxed text-gray-600">
          {isEn ? domain.descriptionEn : domain.description}
        </p>
      </div>

      {/* Sous-domaines */}
      <div className="grid gap-8 md:grid-cols-3">
        {subCards.map((sc) => (
          <Link
            key={sc.path}
            to={sc.path}
            className="group flex flex-col rounded-2xl bg-white p-8 shadow-sm ring-1 ring-gray-100 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:ring-teal-200"
          >
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-50 text-3xl transition-transform group-hover:scale-110">
              {sc.icon}
            </div>
            <h3 className="text-xl font-bold text-gray-900">{isEn ? sc.titleEn : sc.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-gray-600">{isEn ? sc.descEn : sc.desc}</p>
            <ul className="mt-4 flex-1 space-y-1.5">
              {(isEn ? sc.itemsEn : sc.items).map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm text-gray-600">
                  <svg className="h-4 w-4 shrink-0 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-teal-700">
              {page.learn}
              <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </span>
          </Link>
        ))}
      </div>

      {/* Avantages */}
      <div className="mt-16">
        <h2 className="text-center text-2xl font-bold text-gray-900">{page.avantagesTitle}</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {avantages.map((a) => (
            <div key={a.title} className="rounded-2xl bg-white p-6 text-center shadow-sm ring-1 ring-gray-100">
              <div className="mx-auto mb-3 text-4xl">{a.icon}</div>
              <h3 className="font-bold text-gray-900">{isEn ? a.titleEn : a.title}</h3>
              <p className="mt-1 text-sm text-gray-500">{isEn ? a.descEn : a.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Étapes */}
      <div className="mt-16 rounded-3xl bg-gradient-to-br from-teal-700 to-emerald-900 p-10">
        <h2 className="text-center text-2xl font-bold text-white">{page.stepsTitle}</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-4">
          {page.stepsList.map((s, i) => (
            <div key={i} className="text-center">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-white text-lg font-bold text-teal-700">
                {i + 1}
              </div>
              <h3 className="font-bold text-white">{s.t}</h3>
              <p className="mt-1 text-sm text-teal-100">{s.d}</p>
            </div>
          ))}
        </div>
      </div>

      {/* FAQ */}
      <div className="mt-20">
        <FaqAccordion
          title={page.faq}
          subtitle={page.faqSub}
          items={faqs}
        />
      </div>

      {/* CTA */}
      <div className="mt-12 text-center">
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 rounded-full bg-teal-700 px-8 py-4 font-bold text-white shadow-lg shadow-teal-700/30 transition hover:bg-teal-600"
        >
          {page.cta}
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </Link>
      </div>
    </ServiceLayout>
  );
}
