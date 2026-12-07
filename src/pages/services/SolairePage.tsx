import { Link } from "react-router-dom";
import ServiceLayout from "../../components/ServiceLayout";
import FaqAccordion from "../../components/FaqAccordion";
import { useLanguage } from "../../context/LanguageContext";
import { getDomain } from "../../data/services";
import { solaireFaqs, getFaqs } from "../../data/faqs";

const domain = getDomain("solaire")!;

const subCards = [
  {
    path: "/services/solaire/installation",
    title: "Installation Solaire",
    titleEn: "Solar Installation",
    icon: "🔆",
    desc: "Panneaux photovoltaïques, kits solaires complets, systèmes hybrides pour particuliers et entreprises. Dimensionnement sur mesure, pose soignée et mise en service garantie.",
    descEn: "Photovoltaic panels, complete solar kits, hybrid systems for homes and businesses. Custom sizing, careful installation and guaranteed commissioning.",
    items: ["Panneaux 400W-550W", "Onduleurs hybrides", "Batteries lithium, gel & plomb", "Suivi de production"],
    itemsEn: ["Panels 400W-550W", "Hybrid inverters", "Lithium, gel & lead batteries", "Production monitoring"],
  },
  {
    path: "/services/solaire/lampadaires",
    title: "Lampadaires Solaires",
    titleEn: "Solar Streetlights",
    icon: "💡",
    desc: "Éclairage public et privé 100% autonome. Lampadaires avec détecteur de mouvement, batterie intégrée et commande crépusculaire automatique.",
    descEn: "100% autonomous public and private lighting. Streetlights with motion sensor, integrated battery and automatic dusk control.",
    items: ["30W à 100W", "Détecteur de mouvement", "Autonomie 2-3 jours", "Installation clé en main"],
    itemsEn: ["30W to 100W", "Motion sensor", "2-3 days autonomy", "Turnkey installation"],
  },
  {
    path: "/services/solaire/pompes",
    title: "Pompes Solaires",
    titleEn: "Solar Pumps",
    icon: "🚰",
    desc: "Pompage de l'eau pour forage, puits et irrigation. Solutions autonomes fonctionnant uniquement à l'énergie solaire, sans carburant.",
    descEn: "Water pumping for boreholes, wells and irrigation. Autonomous solutions running only on solar energy, no fuel.",
    items: ["Pompes immergées", "Pompes de surface", "Irrigation goutte-à-goutte", "Réservoirs surélevés"],
    itemsEn: ["Submersible pumps", "Surface pumps", "Drip irrigation", "Elevated tanks"],
  },
];

const avantages = [
  { icon: "💰", title: "Économies durables", titleEn: "Lasting savings", desc: "Réduisez ou éliminez vos factures d'électricité et vos dépenses en carburant.", descEn: "Reduce or eliminate your electricity bills and fuel costs." },
  { icon: "🔋", title: "Indépendance énergétique", titleEn: "Energy independence", desc: "Fini les délestages et les coupures : produisez votre propre électricité.", descEn: "No more blackouts: generate your own electricity." },
  { icon: "🌍", title: "Écologique", titleEn: "Eco-friendly", desc: "Une énergie propre et renouvelable qui préserve l'environnement.", descEn: "Clean, renewable energy that protects the environment." },
  { icon: "🛡️", title: "Garantie & suivi", titleEn: "Warranty & support", desc: "Équipements garantis et maintenance assurée par nos techniciens.", descEn: "Guaranteed equipment and maintenance by our technicians." },
];

export default function SolairePage() {
  const { lang } = useLanguage();
  const isEn = lang === "en";
  const title = isEn ? domain.titleEn : domain.title;
  const faqs = getFaqs(solaireFaqs, lang);

  const page = {
    fr: {
      introTitle: "L'énergie solaire au service de vos besoins",
      steps: "Notre démarche en 4 étapes",
      stepsList: [
        { t: "Étude gratuite", d: "Visite sur site et évaluation de vos besoins énergétiques." },
        { t: "Dimensionnement", d: "Calcul précis de la puissance nécessaire et choix des équipements." },
        { t: "Installation", d: "Pose professionnelle par nos techniciens certifiés." },
        { t: "Mise en service", d: "Tests, formation à l'utilisation et suivi après-vente." },
      ],
      faq: "Questions fréquentes sur l'énergie solaire",
      faqSub: "Toutes les réponses à vos questions avant de vous lancer.",
      cta: "Demander une étude gratuite",
    },
    en: {
      introTitle: "Solar energy for your needs",
      steps: "Our 4-step process",
      stepsList: [
        { t: "Free assessment", d: "Site visit and evaluation of your energy needs." },
        { t: "Sizing", d: "Precise calculation of required power and equipment choice." },
        { t: "Installation", d: "Professional installation by our certified technicians." },
        { t: "Commissioning", d: "Testing, user training and after-sales support." },
      ],
      faq: "Frequently asked questions about solar energy",
      faqSub: "All the answers to your questions before you get started.",
      cta: "Request a free study",
    },
  }[lang];

  return (
    <ServiceLayout domain={domain} title={title}>
      {/* Introduction */}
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
          <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-yellow-400 to-amber-600 text-4xl shadow-lg">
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
            className="group flex flex-col rounded-xl bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
          >
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-yellow-50 text-3xl">
              {sc.icon}
            </div>
            <h3 className="text-xl font-bold text-gray-900">
              {isEn ? sc.titleEn : sc.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-gray-600">
              {isEn ? sc.descEn : sc.desc}
            </p>
            <ul className="mt-4 space-y-1.5">
              {(isEn ? sc.itemsEn : sc.items).map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm text-gray-600">
                  <svg className="h-4 w-4 shrink-0 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-yellow-600">
              {isEn ? "Learn more" : "En savoir plus"}
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </span>
          </Link>
        ))}
      </div>

      {/* Avantages */}
      <div className="mt-16">
        <h2 className="text-center text-2xl font-bold text-gray-900">
          {isEn ? "Why choose solar?" : "Pourquoi choisir le solaire ?"}
        </h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {avantages.map((a) => (
            <div key={a.title} className="rounded-xl bg-white p-6 text-center shadow-sm">
              <div className="mx-auto mb-3 text-4xl">{a.icon}</div>
              <h3 className="font-bold text-gray-900">{isEn ? a.titleEn : a.title}</h3>
              <p className="mt-1 text-sm text-gray-500">{isEn ? a.descEn : a.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Étapes */}
      <div className="mt-16 rounded-2xl bg-gradient-to-br from-green-800 to-emerald-900 p-10">
        <h2 className="text-center text-2xl font-bold text-white">{page.steps}</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-4">
          {page.stepsList.map((s, i) => (
            <div key={i} className="text-center">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-yellow-400 text-lg font-bold text-green-900">
                {i + 1}
              </div>
              <h3 className="font-bold text-white">{s.t}</h3>
              <p className="mt-1 text-sm text-green-200">{s.d}</p>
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
          className="inline-flex items-center gap-2 rounded-full bg-green-700 px-8 py-4 font-bold text-white shadow-lg transition hover:bg-green-600"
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
