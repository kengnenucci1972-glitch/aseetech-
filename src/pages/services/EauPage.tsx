import { Link } from "react-router-dom";
import ServiceLayout from "../../components/ServiceLayout";
import FaqAccordion from "../../components/FaqAccordion";
import { useLanguage } from "../../context/LanguageContext";
import { getDomain } from "../../data/services";
import { eauFaqs, getFaqs } from "../../data/faqs";

const domain = getDomain("eau")!;

const subCards = [
  {
    path: "/services/eau/forage",
    title: "Forage & Adduction",
    titleEn: "Drilling & Water Supply",
    icon: "🕳️",
    desc: "Forages manuels et mécaniques, équipement de puits et adduction d'eau potable. Nous remontons l'eau des nappes profondes pour vos maisons, villages et sites isolés.",
    descEn: "Manual and mechanical drilling, well equipment and clean water supply. We bring water from deep aquifers to your homes, villages and remote sites.",
    items: ["Forage manuel & mécanique", "Équipement de puits", "Adduction villageoise", "Analyse de l'eau"],
    itemsEn: ["Manual & mechanical drilling", "Well equipment", "Village water supply", "Water analysis"],
  },
  {
    path: "/services/eau/irrigation",
    title: "Irrigation Agricole",
    titleEn: "Agricultural Irrigation",
    icon: "🌾",
    desc: "Irrigation goutte-à-goutte, aspersion et bassins pour optimiser vos rendements agricoles toute l'année, même en saison sèche.",
    descEn: "Drip irrigation, sprinklers and basins to optimize your crop yields all year round, even in the dry season.",
    items: ["Goutte-à-goutte", "Aspersion", "Bassins de rétention", "Pilotage automatique"],
    itemsEn: ["Drip irrigation", "Sprinklers", "Retention basins", "Automatic control"],
  },
  {
    path: "/services/eau/reservoirs",
    title: "Réservoirs & Distribution",
    titleEn: "Tanks & Distribution",
    icon: "🗼",
    desc: "Châteaux d'eau surélevés, réservoirs de stockage et réseaux de distribution gravitaire ou sous pression pour un approvisionnement fiable.",
    descEn: "Elevated water towers, storage tanks and gravity or pressure distribution networks for reliable supply.",
    items: ["Châteaux d'eau", "Réservoirs surélevés", "Réseaux de distribution", "Surpresseurs"],
    itemsEn: ["Water towers", "Elevated tanks", "Distribution networks", "Pressure boosters"],
  },
];

const avantages = [
  { icon: "💧", title: "Accès à l'eau potable", titleEn: "Clean water access", desc: "L'eau au robinet, même dans les zones sans réseau.", descEn: "Water at the tap, even in areas without network." },
  { icon: "🌞", title: "Solaire ou réseau", titleEn: "Solar or grid", desc: "Pompage solaire ou électrique selon votre situation.", descEn: "Solar or electric pumping depending on your situation." },
  { icon: "🌾", title: "Agriculture productive", titleEn: "Productive agriculture", desc: "Irriguez vos cultures toute l'année, multipliez les récoltes.", descEn: "Irrigate your crops all year round, multiply harvests." },
  { icon: "🛡️", title: "Qualité & durabilité", titleEn: "Quality & durability", desc: "Matériaux certifiés et installations garanties.", descEn: "Certified materials and guaranteed installations." },
];

export default function EauPage() {
  const { lang } = useLanguage();
  const isEn = lang === "en";
  const title = isEn ? domain.titleEn : domain.title;
  const faqs = getFaqs(eauFaqs, lang);

  const page = {
    fr: {
      introTitle: "L'eau, source de vie et de développement",
      whyTitle: "Pourquoi nous confier votre projet d'eau ?",
      steps: "Notre démarche en 4 étapes",
      stepsList: [
        { t: "Étude du besoin", d: "Analyse de la ressource en eau et de vos besoins (débit, usage)." },
        { t: "Dimensionnement", d: "Choix de la pompe, des panneaux et des équipements adaptés." },
        { t: "Réalisation", d: "Forage, installation du pompage et des réseaux." },
        { t: "Mise en service", d: "Tests, formation des utilisateurs et suivi après-vente." },
      ],
      faq: "Questions fréquentes sur l'eau & l'hydraulique",
      faqSub: "Forage, irrigation, réservoirs : les réponses à vos questions.",
      cta: "Étudier mon projet d'eau",
      learn: "En savoir plus",
    },
    en: {
      introTitle: "Water, source of life and development",
      whyTitle: "Why trust us with your water project?",
      steps: "Our 4-step process",
      stepsList: [
        { t: "Needs assessment", d: "Analysis of water resources and your needs (flow, usage)." },
        { t: "Sizing", d: "Choice of suitable pump, panels and equipment." },
        { t: "Implementation", d: "Drilling, pump installation and networks." },
        { t: "Commissioning", d: "Testing, user training and after-sales follow-up." },
      ],
      faq: "Frequently asked questions about water & hydraulics",
      faqSub: "Drilling, irrigation, tanks: the answers to your questions.",
      cta: "Study my water project",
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
          <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500 to-blue-800 text-4xl shadow-lg">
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
            className="group flex flex-col rounded-2xl bg-white p-8 shadow-sm ring-1 ring-gray-100 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:ring-sky-200"
          >
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-50 text-3xl transition-transform group-hover:scale-110">
              {sc.icon}
            </div>
            <h3 className="text-xl font-bold text-gray-900">{isEn ? sc.titleEn : sc.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-gray-600">{isEn ? sc.descEn : sc.desc}</p>
            <ul className="mt-4 flex-1 space-y-1.5">
              {(isEn ? sc.itemsEn : sc.items).map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm text-gray-600">
                  <svg className="h-4 w-4 shrink-0 text-sky-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-sky-700">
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
        <h2 className="text-center text-2xl font-bold text-gray-900">{page.whyTitle}</h2>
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
      <div className="mt-16 rounded-3xl bg-gradient-to-br from-sky-700 to-blue-900 p-10">
        <h2 className="text-center text-2xl font-bold text-white">{page.steps}</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-4">
          {page.stepsList.map((s, i) => (
            <div key={i} className="text-center">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-white text-lg font-bold text-sky-700">
                {i + 1}
              </div>
              <h3 className="font-bold text-white">{s.t}</h3>
              <p className="mt-1 text-sm text-sky-100">{s.d}</p>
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
          className="inline-flex items-center gap-2 rounded-full bg-sky-700 px-8 py-4 font-bold text-white shadow-lg shadow-sky-700/30 transition hover:bg-sky-600"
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
