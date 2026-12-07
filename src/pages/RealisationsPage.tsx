import { useState } from "react";
import { Link } from "react-router-dom";
import ScrollReveal from "../components/ScrollReveal";
import { useLanguage } from "../context/LanguageContext";

interface Projet {
  id: string;
  title: string;
  titleEn: string;
  lieu?: string;
  lieuEn?: string;
  categorie: string;
  categorieEn: string;
  desc: string;
  descEn: string;
  bg: string;
  icon: React.ReactNode;
  stats: string[];
  statsEn: string[];
  problem?: string;
  problemEn?: string;
  solution?: string;
  solutionEn?: string;
  photo?: string;
}

const projets: Projet[] = [
  {
    id: "mbe",
    title: "Système d'irrigation solaire – Mbe",
    titleEn: "Solar irrigation system – Mbe",
    lieu: "Village de Mbe, Adamaoua",
    lieuEn: "Mbe village, Adamaoua",
    categorie: "Énergie Solaire",
    categorieEn: "Solar Energy",
    desc: "Installation d'un système d'irrigation complet (forage + réservoir + goutte-à-goutte et aspersion sur 3 ha) pour arroser toute l'année.",
    descEn: "Installation of a complete irrigation system (borehole + tank + drip and sprinkler over 3 ha) for year-round watering.",
    bg: "from-green-600 to-emerald-800",
    icon: (
      <svg className="h-10 w-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
    ),
    stats: ["3 ha irrigués", "Forage + réservoir", "Goutte-à-goutte"],
    statsEn: ["3 ha irrigated", "Borehole + tank", "Drip irrigation"],
    problem: "Au village de Mbe dans l'Adamaoua, la longue saison sèche arrête toute production : l'agriculture dépend uniquement de la pluie, les rendements sont faibles et les familles restent pauvres.",
    problemEn: "In the village of Mbe in Adamaoua, the long dry season stops all production: farming depends solely on rain, yields are low and families remain poor.",
    solution: "Nous avons installé un système d'irrigation (forage + réservoir + goutte-à-goutte et aspersion sur 3 ha) pour arroser toute l'année, sans effort et sans gaspiller l'eau.",
    solutionEn: "We installed an irrigation system (borehole + tank + drip and sprinkler over 3 ha) to water all year round, effortlessly and without wasting water.",
    photo: "https://i.ibb.co/qLTy7byB/20260730-225940-COLLAGE.jpg",
  },
  {
    id: "mendou",
    title: "Station de pompage solaire – Mendou",
    titleEn: "Solar pumping station – Mendou",
    lieu: "Village Mendou, Yaoundé",
    lieuEn: "Mendou village, Yaounde",
    categorie: "Énergie Solaire",
    categorieEn: "Solar Energy",
    desc: "Station de pompage solaire avec panneaux et pompe immergée pour alimenter 2 réservoirs surélevés.",
    descEn: "Solar pumping station with panels and submersible pump to feed 2 elevated tanks.",
    bg: "from-cyan-600 to-blue-800",
    icon: (
      <svg className="h-10 w-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
    ),
    stats: ["Pompe immergée", "2 réservoirs", "Énergie solaire"],
    statsEn: ["Submersible pump", "2 tanks", "Solar energy"],
    problem: "Au village Mendou à Yaoundé, pas d'électricité ni d'eau courante.",
    problemEn: "In Mendou village, Yaounde, there is no electricity or running water.",
    solution: "Nous avons installé une station de pompage solaire (panneaux + pompe immergée) qui remplit 2 réservoirs surélevés.",
    solutionEn: "We installed a solar pumping station (panels + submersible pump) that fills 2 elevated tanks.",
    photo: "https://i.ibb.co/5hnjjLnJ/FB-IMG-1785308087413.jpg",
  },
  {
    id: "dschang",
    title: "Système solaire hybride – Immeuble Dschang",
    titleEn: "Hybrid solar system – Dschang building",
    lieu: "Dschang, Ouest Cameroun",
    lieuEn: "Dschang, West Cameroon",
    categorie: "Énergie Solaire",
    categorieEn: "Solar Energy",
    desc: "Installation d'un système solaire hybride d'environ 22 kWc pour un immeuble à Dschang.",
    descEn: "Installation of an approx. 22 kWp hybrid solar system for a building in Dschang.",
    bg: "from-yellow-600 to-amber-800",
    icon: (
      <svg className="h-10 w-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
    stats: ["22 kWc", "40 panneaux", "4 onduleurs hybrides"],
    statsEn: ["22 kWp", "40 panels", "4 hybrid inverters"],
    problem: "Le site dépendait d'un réseau électrique instable (délestages) et de groupes électrogènes coûteux et polluants.",
    problemEn: "The site depended on an unstable power grid (blackouts) and expensive, polluting generators.",
    solution: "Installation d'un système solaire hybride d'environ 22 kWc : 40 panneaux sur toiture, 4 onduleurs hybrides en parallèle + batteries de stockage.",
    solutionEn: "Installation of an approx. 22 kWp hybrid solar system: 40 rooftop panels, 4 parallel hybrid inverters + storage batteries.",
    photo: "https://i.ibb.co/s78zp2c/20260729-165235-COLLAGE.jpg",
  },
  {
    id: "odza",
    title: "Système solaire hybride – Maison Odza",
    titleEn: "Hybrid solar system – Odza house",
    lieu: "Odza, Yaoundé",
    lieuEn: "Odza, Yaounde",
    categorie: "Énergie Solaire",
    categorieEn: "Solar Energy",
    desc: "Installation d'un système solaire hybride d'environ 60 kWc pour une maison à Odza.",
    descEn: "Installation of an approx. 60 kWp hybrid solar system for a house in Odza.",
    bg: "from-emerald-600 to-green-800",
    icon: (
      <svg className="h-10 w-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
    stats: ["60 kWc", "28 panneaux", "4 onduleurs hybrides"],
    statsEn: ["60 kWp", "28 panels", "4 hybrid inverters"],
    problem: "À cause des délestages permanents.",
    problemEn: "Due to permanent blackouts.",
    solution: "Installation d'un système solaire hybride d'environ 60 kWc : 28 panneaux sur toiture, 4 onduleurs hybrides en parallèle + batteries de stockage.",
    solutionEn: "Installation of an approx. 60 kWp hybrid solar system: 28 rooftop panels, 4 parallel hybrid inverters + storage batteries.",
    photo: "https://i.ibb.co/zhfPxxcr/20260729-114238-COLLAGE.jpg",
  },
  {
    id: "est",
    title: "Mini-centrale solaire – Site Est",
    titleEn: "Solar mini-plant – East site",
    lieu: "Région de l'Est, Cameroun",
    lieuEn: "East Region, Cameroon",
    categorie: "Énergie Solaire",
    categorieEn: "Solar Energy",
    desc: "Mini-réseau solaire hybride de 40 kWc pour un site isolé fonctionnant uniquement au groupe électrogène.",
    descEn: "40 kWp hybrid solar mini-grid for an isolated site running only on a generator.",
    bg: "from-indigo-600 to-blue-800",
    icon: (
      <svg className="h-10 w-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
    stats: ["40 kWc", "75 panneaux au sol", "Batteries en racks"],
    statsEn: ["40 kWp", "75 ground panels", "Rack batteries"],
    problem: "Site isolé à l'Est, sans réseau électrique fiable et fonctionnant uniquement au groupe électrogène.",
    problemEn: "Isolated site in the East, without a reliable power grid and running only on a generator.",
    solution: "Mini-centrale solaire hybride de 40 kWc : 75 panneaux posés au sol sur structures métalliques + 5 onduleurs-chargeurs + batteries en racks.",
    solutionEn: "40 kWp hybrid solar mini-plant: 75 ground-mounted panels on metal structures + 5 inverter-chargers + rack batteries.",
    photo: "https://i.ibb.co/Q7VcVcSp/20260729-111818-COLLAGE.jpg",
  },
  {
    id: "magasin",
    title: "Vidéosurveillance – Magasin",
    titleEn: "Video surveillance – Shop",
    categorie: "Caméras & Alarmes",
    categorieEn: "Cameras & Alarms",
    desc: "Face aux risques de vol et d'effraction, ce magasin s'est équipé d'un kit de vidéosurveillance complet : 8 caméras HD 4K avec audio bidirectionnel et enregistreur. Le gérant surveille désormais sa boutique en direct, 24h/24, sur écran ou depuis son téléphone et même à distance.",
    descEn: "Facing theft and burglary risks, this shop equipped itself with a complete surveillance kit: 8 HD 4K cameras with two-way audio and recorder. The manager now monitors the shop live, 24/7, on screen or from his phone, even remotely.",
    bg: "from-red-600 to-red-800",
    icon: (
      <svg className="h-10 w-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
      </svg>
    ),
    stats: ["8 caméras 4K", "Audio bidirectionnel", "Surveillance 24h/24"],
    statsEn: ["8 4K cameras", "Two-way audio", "24/7 surveillance"],
    photo: "https://i.ibb.co/Rp6LQFZN/20260729-063757-COLLAGE.jpg",
  },
  {
    id: "bastos",
    title: "Vidéosurveillance extérieure – Villa Bastos",
    titleEn: "Outdoor surveillance – Bastos villa",
    lieu: "Bastos, Yaoundé",
    lieuEn: "Bastos, Yaounde",
    categorie: "Caméras & Alarmes",
    categorieEn: "Cameras & Alarms",
    desc: "Pour sécuriser cette villa à Bastos contre les intrusions, nous avons installé un système de vidéosurveillance extérieur : plusieurs caméras HD fixées en hauteur autour de la maison, reliées à un enregistreur. Le propriétaire visualise désormais toute sa propriété en direct, 24h/24, sur son écran ou son téléphone — de jour comme de nuit.",
    descEn: "To secure this villa in Bastos against intrusions, we installed an outdoor surveillance system: several HD cameras mounted high around the house, connected to a recorder. The owner now views the whole property live, 24/7, on screen or phone — day and night.",
    bg: "from-red-700 to-rose-800",
    icon: (
      <svg className="h-10 w-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
      </svg>
    ),
    stats: ["Caméras HD extérieures", "Vision jour & nuit", "Surveillance 24h/24"],
    statsEn: ["Outdoor HD cameras", "Day & night vision", "24/7 surveillance"],
    photo: "https://i.ibb.co/7xsJYq6x/20260729-170818-COLLAGE.jpg",
  },
  {
    id: "bafoussam",
    title: "Installation électrique – Villa Bafoussam",
    titleEn: "Electrical installation – Bafoussam villa",
    lieu: "Bafoussam, Ouest Cameroun",
    lieuEn: "Bafoussam, West Cameroon",
    categorie: "Électricité Bâtiment",
    categorieEn: "Building Electricity",
    desc: "Installation électrique complète de cette villa à Bafoussam : gaines encastrées, câblage et tableau de distribution équipé de protections. Résultat : un bâtiment électrifié aux normes, sécurisé, avec un éclairage moderne et design dans toutes les pièces.",
    descEn: "Complete electrical installation for this villa in Bafoussam: embedded conduits, wiring and a protected distribution panel. Result: a code-compliant, secure building with modern, stylish lighting in every room.",
    bg: "from-blue-600 to-blue-800",
    icon: (
      <svg className="h-10 w-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    stats: ["Gaines encastrées", "Tableau protégé", "Éclairage design"],
    statsEn: ["Embedded conduits", "Protected panel", "Design lighting"],
    photo: "https://i.ibb.co/j94qCBmP/20260729-080230-COLLAGE.jpg",
  },
  {
    id: "split",
    title: "Installation climatiseurs split",
    titleEn: "Split AC installation",
    categorie: "Froid & Climatisation",
    categorieEn: "Cooling & Air Conditioning",
    desc: "Mise en service de climatiseurs split neufs : fixation murale des unités intérieures et extérieures, raccordement frigorifique et électrique. Le client profite désormais d'un air frais et agréable dans son logement, en toute saison.",
    descEn: "Commissioning of new split AC units: wall mounting of indoor and outdoor units, cooling and electrical connection. The client now enjoys fresh, pleasant air in their home, all year round.",
    bg: "from-cyan-600 to-cyan-800",
    icon: (
      <svg className="h-10 w-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707" />
      </svg>
    ),
    stats: ["Unités int. & ext.", "Raccordement frigorifique", "Confort toute saison"],
    statsEn: ["Indoor & outdoor units", "Cooling connection", "All-season comfort"],
    photo: "https://i.ibb.co/675YBs2K/20260729-064802-COLLAGE.jpg",
  },
  {
    id: "bamenda",
    title: "Construction d'immeuble – Bamenda",
    titleEn: "Building construction – Bamenda",
    lieu: "Bamenda, Nord-Ouest Cameroun",
    lieuEn: "Bamenda, Northwest Cameroon",
    categorie: "Génie Civil",
    categorieEn: "Civil Engineering",
    desc: "Nous avons participé à la construction d'un immeuble à Bamenda : gros œuvre, électricité et aménagements.",
    descEn: "We took part in the construction of a building in Bamenda: structural work, electricity and fittings.",
    bg: "from-stone-600 to-stone-800",
    icon: (
      <svg className="h-10 w-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
    stats: ["Construction complète", "Gros œuvre", "Électricité"],
    statsEn: ["Complete construction", "Structural work", "Electricity"],
    photo: "https://i.ibb.co/VY89RCTf/edited-inverse-improved.jpg",
  },
  {
    id: "olembe",
    title: "Construction immeuble R+2 – Béton armé",
    titleEn: "R+2 building construction – Reinforced concrete",
    lieu: "Olembé, Yaoundé",
    lieuEn: "Olembe, Yaounde",
    categorie: "Génie Civil",
    categorieEn: "Civil Engineering",
    desc: "Projet de construction d'un immeuble R+2 en structure béton armé : fondations, poteaux, planchers et finitions complets, réalisé sur une durée de 14 mois.",
    descEn: "Construction project of an R+2 building in reinforced concrete: foundations, columns, floors and complete finishes, completed over 14 months.",
    bg: "from-stone-700 to-zinc-800",
    icon: (
      <svg className="h-10 w-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
    stats: ["R+2", "Béton armé", "14 mois de travaux"],
    statsEn: ["R+2", "Reinforced concrete", "14 months of work"],
    photo: "https://i.ibb.co/8VvCPY8/FB-IMG-1784715493552.jpg",
  },
];

const categories = [
  "Tous",
  "Énergie Solaire",
  "Électricité Bâtiment",
  "Génie Civil",
  "Froid & Climatisation",
  "Caméras & Alarmes",
];

export default function RealisationsPage() {
  const [activeCat, setActiveCat] = useState("Tous");
  const { lang } = useLanguage();
  const isEn = lang === "en";

  const filtered =
    activeCat === "Tous"
      ? projets
      : projets.filter((p) => p.categorie === activeCat);

  const page = {
    fr: {
      badge: "Nos projets",
      title: "Nos Réalisations",
      subtitle:
        "Des projets concrets, des résultats mesurables. Découvrez comment nous transformons les défis en solutions durables.",
      empty: "Aucune réalisation dans cette catégorie pour le moment.",
      ctaTitle: "Vous avez un projet similaire ?",
      ctaDesc:
        "Confiez-nous votre projet et bénéficiez de notre expertise pour un résultat à la hauteur de vos attentes.",
      ctaBtn: "Demander un devis",
      ctaBtn2: "Voir nos services",
      problem: "Problème",
      solution: "Solution",
    },
    en: {
      badge: "Our projects",
      title: "Our Projects",
      subtitle:
        "Real projects, measurable results. Discover how we turn challenges into sustainable solutions.",
      empty: "No projects in this category yet.",
      ctaTitle: "Have a similar project?",
      ctaDesc:
        "Entrust us with your project and benefit from our expertise for a result that meets your expectations.",
      ctaBtn: "Request a quote",
      ctaBtn2: "See our services",
      problem: "Problem",
      solution: "Solution",
    },
  }[lang];

  const categoriesLoc = isEn
    ? [
        { label: "All", value: "Tous" },
        { label: "Solar Energy", value: "Énergie Solaire" },
        { label: "Building Electricity", value: "Électricité Bâtiment" },
        { label: "Civil Engineering", value: "Génie Civil" },
        { label: "Cooling & AC", value: "Froid & Climatisation" },
        { label: "Cameras & Alarms", value: "Caméras & Alarmes" },
      ]
    : categories.map((c) => ({ label: c, value: c }));

  return (
    <div>
      {/* Header */}
      <section className="relative overflow-hidden bg-green-950 py-20">
        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-yellow-400/10 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-yellow-400">
            {page.badge}
          </span>
          <h1 className="mt-3 text-4xl font-bold text-white sm:text-5xl">
            {page.title}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-green-100">
            {page.subtitle}
          </p>
        </div>
      </section>

      {/* Filtres */}
      <section className="sticky top-20 z-30 border-b border-gray-200 bg-white/95 py-4 backdrop-blur">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-2">
            {categoriesLoc.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setActiveCat(cat.value)}
                className={`rounded-full px-5 py-2 text-sm font-semibold transition-all ${
                  activeCat === cat.value
                    ? "bg-green-700 text-white shadow-md"
                    : "bg-gray-100 text-gray-600 hover:bg-green-50 hover:text-green-700"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Grille des réalisations */}
      <section className="bg-gray-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {filtered.length === 0 ? (
            <p className="py-20 text-center text-gray-500">{page.empty}</p>
          ) : (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((projet, idx) => (
                <ScrollReveal key={projet.id} delay={(idx % 3) * 100}>
                  <article className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-gray-100 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:ring-green-200">
                    {/* Photo */}
                    {projet.photo ? (
                      <div className="relative overflow-hidden">
                        <img
                          src={projet.photo}
                          alt={isEn ? projet.titleEn : projet.title}
                          className="h-56 w-full object-cover transition duration-500 group-hover:scale-105"
                        />
                        <span className="absolute left-3 top-3 rounded-full bg-black/50 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                          {isEn ? projet.categorieEn : projet.categorie}
                        </span>
                      </div>
                    ) : (
                      <div
                        className={`flex h-44 items-center justify-center bg-gradient-to-br ${projet.bg}`}
                      >
                        <div className="text-center">
                          <div className="mx-auto mb-2 flex h-16 w-16 items-center justify-center rounded-full bg-white/20">
                            {projet.icon}
                          </div>
                          <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-medium text-white">
                            {isEn ? projet.categorieEn : projet.categorie}
                          </span>
                        </div>
                      </div>
                    )}

                    {/* Contenu */}
                    <div className="flex flex-1 flex-col p-6">
                      {(isEn ? projet.lieuEn : projet.lieu) && (
                        <div className="mb-2 flex items-center gap-1.5 text-xs text-gray-400">
                          📍 {isEn ? projet.lieuEn : projet.lieu}
                        </div>
                      )}
                      <h3 className="text-lg font-bold text-gray-900">
                        {isEn ? projet.titleEn : projet.title}
                      </h3>

                      {projet.problem ? (
                        <div className="mt-3 space-y-3">
                          <div>
                            <span className="text-[11px] font-bold uppercase tracking-wider text-red-500">
                              ⚠️ {page.problem}
                            </span>
                            <p className="mt-1 text-sm leading-relaxed text-gray-600">
                              {isEn ? projet.problemEn : projet.problem}
                            </p>
                          </div>
                          <div>
                            <span className="text-[11px] font-bold uppercase tracking-wider text-green-700">
                              ✓ {page.solution}
                            </span>
                            <p className="mt-1 text-sm leading-relaxed text-gray-700">
                              {isEn ? projet.solutionEn : projet.solution}
                            </p>
                          </div>
                        </div>
                      ) : (
                        <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-500">
                          {isEn ? projet.descEn : projet.desc}
                        </p>
                      )}

                      <div className="mt-4 flex flex-wrap gap-2">
                        {(isEn ? projet.statsEn : projet.stats).map((stat, i) => (
                          <span
                            key={i}
                            className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700"
                          >
                            {stat}
                          </span>
                        ))}
                      </div>
                    </div>
                  </article>
                </ScrollReveal>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <ScrollReveal>
            <h2 className="text-3xl font-bold text-gray-900">
              {page.ctaTitle}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-gray-600">
              {page.ctaDesc}
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link
                to="/contact"
                className="rounded-full bg-green-700 px-8 py-3.5 font-semibold text-white shadow-lg transition hover:bg-green-600"
              >
                {page.ctaBtn}
              </Link>
              <Link
                to="/services"
                className="rounded-full border-2 border-green-700 px-8 py-3.5 font-semibold text-green-700 transition hover:bg-green-50"
              >
                {page.ctaBtn2}
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
