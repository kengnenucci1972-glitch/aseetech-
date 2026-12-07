import { Link } from "react-router-dom";
import ServiceLayout from "../../components/ServiceLayout";
import { useLanguage } from "../../context/LanguageContext";
import { getDomain } from "../../data/services";

const domain = getDomain("solaire")!;
const sub = domain.subPages[0];

const solutions = [
  {
    title: "Système autonome (Off-grid)",
    titleEn: "Off-grid System",
    desc: "Indépendance totale du réseau : panneaux + batteries + onduleur. Idéal pour les zones sans électricité fiable.",
    descEn: "Total independence from the grid: panels + batteries + inverter. Ideal for areas without reliable electricity.",
    pour: "Villages, sites isolés, maisons de campagne",
    pourEn: "Villages, remote sites, country homes",
    icon: "🏝️",
  },
  {
    title: "Système hybride",
    titleEn: "Hybrid System",
    desc: "Combiné au réseau électrique : le solaire alimente vos appareils en priorité, le réseau prend le relais si besoin.",
    descEn: "Combined with the grid: solar powers your appliances first, the grid takes over if needed.",
    pour: "Maisons, immeubles, commerces en zone urbaine",
    pourEn: "Homes, buildings, urban businesses",
    icon: "🏙️",
  },
  {
    title: "Système connecté au réseau (On-grid)",
    titleEn: "Grid-connected System (On-grid)",
    desc: "Injection de votre surplus de production dans le réseau, avec réduction importante de la facture.",
    descEn: "Inject your surplus production into the grid, with significant bill reduction.",
    pour: "Entreprises et bâtiments raccordés",
    pourEn: "Connected businesses and buildings",
    icon: "🏢",
  },
  {
    title: "Kit solaire plug & play",
    titleEn: "Plug & Play Solar Kit",
    desc: "Solution compacte et facile à installer pour l'éclairage, la télévision, les chargeurs et petits appareils.",
    descEn: "Compact, easy-to-install solution for lighting, TV, chargers and small appliances.",
    pour: "Particuliers, petites boutiques",
    pourEn: "Individuals, small shops",
    icon: "📦",
  },
];

const prestations = [
  "Étude de faisabilité et visite technique gratuite",
  "Dimensionnement personnalisé (puissance, autonomie)",
  "Fourniture de panneaux, onduleurs, batteries et accessoires",
  "Pose sur toiture, terrasse ou au sol (structures métalliques)",
  "Câblage et raccordement électrique aux normes",
  "Mise en service, tests et formation à l'utilisation",
  "Maintenance préventive et nettoyage des panneaux",
  "Extension et évolution de votre système",
];
const prestationsEn = [
  "Free feasibility study and technical visit",
  "Custom sizing (power, autonomy)",
  "Supply of panels, inverters, batteries and accessories",
  "Installation on roof, terrace or ground (metal structures)",
  "Compliant electrical wiring and connection",
  "Commissioning, testing and user training",
  "Preventive maintenance and panel cleaning",
  "System expansion and upgrade",
];

const batterieTypes = [
  {
    nom: "Batteries Plomb ouvert",
    nomEn: "Flooded Lead-Acid Batteries",
    desc: "La solution économique, idéale pour les installations de base à budget maîtrisé. Nécessite un entretien simple : contrôle du niveau d'eau distillée.",
    descEn: "The economical solution, ideal for basic installations on a budget. Requires simple maintenance: checking distilled water level.",
    pour: "Kits d'éclairage, petites installations",
    pourEn: "Lighting kits, small installations",
    duree: "3 à 5 ans",
    dureeEn: "3-5 years",
    icon: "🔋",
    badge: "Économique",
    badgeEn: "Economical",
  },
  {
    nom: "Batteries Gel",
    nomEn: "Gel Batteries",
    desc: "Sans entretien, résistantes aux cycles fréquents et aux températures élevées. Technologie fiable et sécurisée, très répandue au Cameroun.",
    descEn: "Maintenance-free, resistant to frequent cycles and high temperatures. Reliable and safe technology, very common in Cameroon.",
    pour: "Maisons, commerces, petites entreprises",
    pourEn: "Homes, shops, small businesses",
    duree: "5 à 8 ans",
    dureeEn: "5-8 years",
    icon: "🧪",
    badge: "Populaire",
    badgeEn: "Popular",
  },
  {
    nom: "Batteries AGM",
    nomEn: "AGM Batteries",
    desc: "Technologie avancée à absorption de gaz : plus puissante, recharge rapide et grande résistance aux vibrations. Idéale pour les usages intensifs.",
    descEn: "Advanced gas-absorption technology: more powerful, fast charging and highly vibration-resistant. Ideal for intensive use.",
    pour: "Pompes, clims, usages quotidiens intensifs",
    pourEn: "Pumps, ACs, intensive daily use",
    duree: "6 à 10 ans",
    dureeEn: "6-10 years",
    icon: "⚡",
    badge: "Performante",
    badgeEn: "Powerful",
  },
  {
    nom: "Batteries Lithium (LiFePO4)",
    nomEn: "Lithium Batteries (LiFePO4)",
    desc: "Le haut de gamme : durée de vie exceptionnelle, légèreté, charge rapide, 100% de profondeur de décharge et zéro entretien.",
    descEn: "Top of the range: exceptional lifespan, light weight, fast charging, 100% depth of discharge and zero maintenance.",
    pour: "Villas, entreprises, sites exigeants",
    pourEn: "Villas, businesses, demanding sites",
    duree: "10 à 15 ans",
    dureeEn: "10-15 years",
    icon: "🚀",
    badge: "Premium",
    badgeEn: "Premium",
  },
];

export default function InstallationSolairePage() {
  const { lang } = useLanguage();
  const isEn = lang === "en";
  const title = isEn ? sub.titleEn : sub.title;

  const page = {
    fr: {
      introTitle: "Installation de systèmes photovoltaïques",
      introDesc:
        "Nous concevons et installons des centrales solaires de toutes tailles : de la petite installation résidentielle aux mini-centrales de plusieurs dizaines de kWc.",
      solutions: "Nos solutions",
      prestations: "Ce que comprend notre service",
      batteryTitle: "Quelle batterie pour votre installation ?",
      batteryDesc:
        "Le stockage est le cœur de votre système solaire. Nous vous conseillons la technologie la plus adaptée à votre budget et à vos besoins, parmi 4 familles de batteries.",
      life: "Durée de vie",
      tip: "Notre conseil",
      tipText:
        "pour une maison, le gel et l'AGM offrent le meilleur rapport qualité/prix. Pour un usage intensif ou professionnel, la batterie lithium est l'investissement le plus rentable sur le long terme. Nous vous aidons à choisir selon votre budget.",
      cta1: "Obtenir un devis personnalisé",
      cta2: "Demander les prix des équipements",
    },
    en: {
      introTitle: "Photovoltaic System Installation",
      introDesc:
        "We design and install solar plants of all sizes: from small residential installations to mini-plants of several tens of kWp.",
      solutions: "Our solutions",
      prestations: "What our service includes",
      batteryTitle: "Which battery for your installation?",
      batteryDesc:
        "Storage is the heart of your solar system. We advise you on the technology best suited to your budget and needs, among 4 battery families.",
      life: "Lifespan",
      tip: "Our advice",
      tipText:
        "for a home, gel and AGM offer the best value for money. For intensive or professional use, the lithium battery is the most profitable long-term investment. We help you choose according to your budget.",
      cta1: "Get a personalized quote",
      cta2: "Ask for equipment prices",
    },
  }[lang];

  return (
    <ServiceLayout domain={domain} title={title}>
      <div className="mb-10 text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-yellow-400 to-amber-600 text-3xl shadow-lg">{sub.icon}</div>
        <h2 className="text-3xl font-bold text-gray-900">{page.introTitle}</h2>
        <p className="mx-auto mt-3 max-w-2xl text-gray-600">{page.introDesc}</p>
      </div>

      {/* Solutions */}
      <h3 className="mb-6 text-2xl font-bold text-gray-900">{page.solutions}</h3>
      <div className="grid gap-6 md:grid-cols-2">
        {solutions.map((s) => (
          <div key={s.title} className="rounded-xl bg-white p-6 shadow-sm transition hover:shadow-md">
            <div className="mb-3 flex items-center gap-3">
              <span className="text-3xl">{s.icon}</span>
              <h4 className="text-lg font-bold text-gray-900">{isEn ? s.titleEn : s.title}</h4>
            </div>
            <p className="text-sm leading-relaxed text-gray-600">{isEn ? s.descEn : s.desc}</p>
            <p className="mt-3 inline-block rounded-full bg-yellow-50 px-3 py-1 text-xs font-medium text-yellow-700">
              {isEn ? s.pourEn : s.pour}
            </p>
          </div>
        ))}
      </div>

      {/* Prestations */}
      <div className="mt-14">
        <h3 className="mb-6 text-2xl font-bold text-gray-900">{page.prestations}</h3>
        <div className="grid gap-3 rounded-xl bg-white p-8 shadow-sm md:grid-cols-2">
          {(isEn ? prestationsEn : prestations).map((p) => (
            <div key={p} className="flex items-start gap-3">
              <svg className="mt-0.5 h-5 w-5 shrink-0 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span className="text-gray-700">{p}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Types de batteries */}
      <div className="mt-14">
        <h3 className="mb-2 text-2xl font-bold text-gray-900">{page.batteryTitle}</h3>
        <p className="mb-6 max-w-3xl text-gray-600">{page.batteryDesc}</p>
        <div className="grid gap-6 md:grid-cols-2">
          {batterieTypes.map((b) => (
            <div
              key={b.nom}
              className="group relative overflow-hidden rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100 transition hover:shadow-lg"
            >
              <span className="absolute right-4 top-4 rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-700">
                {isEn ? b.badgeEn : b.badge}
              </span>
              <div className="mb-3 flex items-center gap-3">
                <span className="text-3xl">{b.icon}</span>
                <h4 className="text-lg font-bold text-gray-900">{isEn ? b.nomEn : b.nom}</h4>
              </div>
              <p className="text-sm leading-relaxed text-gray-600">{isEn ? b.descEn : b.desc}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="rounded-full bg-yellow-50 px-3 py-1 text-xs font-medium text-yellow-700">
                  🎯 {isEn ? b.pourEn : b.pour}
                </span>
                <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
                  ⏱️ {page.life} : {isEn ? b.dureeEn : b.duree}
                </span>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-6 rounded-xl bg-green-50 p-5 text-sm text-green-800">
          💡 <strong>{page.tip} :</strong> {page.tipText}
        </div>
      </div>

      {/* CTA */}
      <div className="mt-12 text-center">
        <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-green-700 px-8 py-4 font-bold text-white shadow-lg transition hover:bg-green-600">
          {page.cta1}
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </Link>
        <Link to="/contact" className="ml-4 inline-flex items-center gap-2 rounded-full border-2 border-green-700 px-8 py-4 font-bold text-green-700 transition hover:bg-green-50">
          {page.cta2}
        </Link>
      </div>
    </ServiceLayout>
  );
}
