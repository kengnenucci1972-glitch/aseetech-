import { Lang } from "../i18n/translations";

export interface ServicePage {
  path: string;
  title: string;
  titleEn: string;
  short: string;
  shortEn: string;
  icon: string;
  bg: string;
}

export interface ServiceDomain {
  id: string;
  path: string;
  title: string;
  titleEn: string;
  tagline: string;
  taglineEn: string;
  description: string;
  descriptionEn: string;
  bg: string;
  icon: string;
  /** Photo réelle représentative du domaine (optionnelle) */
  image?: string;
  subPages: ServicePage[];
}

export const serviceDomains: ServiceDomain[] = [
  {
    id: "solaire",
    path: "/services/solaire",
    title: "Énergie Solaire",
    titleEn: "Solar Energy",
    tagline: "Le soleil, votre source d'énergie illimitée",
    taglineEn: "The sun, your unlimited energy source",
    description:
      "Exploitez l'énergie du soleil pour réduire vos factures, sécuriser votre approvisionnement électrique et contribuer à un avenir durable. Nous concevons, installons et entretenons des systèmes solaires adaptés aux besoins des particuliers, des entreprises et des collectivités au Cameroun.",
    descriptionEn:
      "Harness the sun's energy to reduce your bills, secure your power supply and contribute to a sustainable future. We design, install and maintain solar systems suited to the needs of households, businesses and communities in Cameroon.",
    bg: "from-yellow-500 to-amber-700",
    icon: "☀️",
    image: "/images/services/energie-solaire.jpg",
    subPages: [
      { path: "/services/solaire/installation", title: "Installation Solaire", titleEn: "Solar Installation", short: "Panneaux & kits solaires", shortEn: "Panels & solar kits", icon: "🔆", bg: "from-yellow-400 to-amber-600" },
      { path: "/services/solaire/lampadaires", title: "Lampadaires Solaires", titleEn: "Solar Streetlights", short: "Éclairage public autonome", shortEn: "Autonomous public lighting", icon: "💡", bg: "from-amber-400 to-orange-600" },
      { path: "/services/solaire/pompes", title: "Pompes Solaires", titleEn: "Solar Pumps", short: "Eau & irrigation solaire", shortEn: "Water & solar irrigation", icon: "🚰", bg: "from-cyan-400 to-blue-600" },
    ],
  },
  {
    id: "electricite",
    path: "/services/electricite",
    title: "Électricité Bâtiment & Industriel",
    titleEn: "Building & Industrial Electricity",
    tagline: "Des installations sûres, conformes et performantes",
    taglineEn: "Safe, compliant and efficient installations",
    description:
      "De la conception à la maintenance, nous réalisons des installations électriques fiables pour les bâtiments résidentiels, commerciaux et industriels. Nos travaux respectent les normes en vigueur et garantissent la sécurité de vos biens et de vos équipes.",
    descriptionEn:
      "From design to maintenance, we build reliable electrical installations for residential, commercial and industrial buildings. Our work meets current standards and ensures the safety of your property and your teams.",
    bg: "from-blue-600 to-blue-900",
    icon: "⚡",
    image: "/images/services/electricite.jpg",
    subPages: [
      { path: "/services/electricite/batiment", title: "Électricité Bâtiment", titleEn: "Building Electricity", short: "Résidentiel & commercial", shortEn: "Residential & commercial", icon: "🏠", bg: "from-blue-400 to-blue-700" },
      { path: "/services/electricite/industriel", title: "Électricité Industrielle", titleEn: "Industrial Electricity", short: "Usines & sites de production", shortEn: "Factories & production sites", icon: "🏭", bg: "from-indigo-400 to-indigo-700" },
      { path: "/services/electricite/depannage", title: "Dépannage & Maintenance", titleEn: "Troubleshooting & Maintenance", short: "Urgences & entretien", shortEn: "Emergencies & upkeep", icon: "🔧", bg: "from-sky-400 to-sky-700" },
    ],
  },
  {
    id: "genie-civil",
    path: "/services/genie-civil",
    title: "Génie Civil & Bâtiment",
    titleEn: "Civil Engineering & Building",
    tagline: "Construisons ensemble vos projets",
    taglineEn: "Let's build your projects together",
    description:
      "Nous réalisons vos projets de construction et de rénovation avec rigueur et professionnalisme : fondations, gros œuvre, second œuvre et finitions. Du devis à la livraison, nous vous accompagnons à chaque étape.",
    descriptionEn:
      "We carry out your construction and renovation projects with rigor and professionalism: foundations, structural work, finishing and fittings. From quote to delivery, we support you at every stage.",
    bg: "from-stone-600 to-stone-900",
    icon: "🏗️",
    image: "/images/services/genie-civil.jpg",
    subPages: [
      { path: "/services/genie-civil/construction", title: "Construction", titleEn: "Construction", short: "Bâtiments neufs R+1 à R+4", shortEn: "New buildings R+1 to R+4", icon: "🏢", bg: "from-stone-500 to-stone-800" },
      { path: "/services/genie-civil/renovation", title: "Rénovation", titleEn: "Renovation", short: "Réhabilitation & extension", shortEn: "Rehabilitation & extension", icon: "🛠️", bg: "from-amber-500 to-amber-800" },
      { path: "/services/genie-civil/amenagement", title: "Aménagement", titleEn: "Fitting-out", short: "Intérieur & extérieur", shortEn: "Indoor & outdoor", icon: "🪑", bg: "from-emerald-500 to-emerald-800" },
    ],
  },
  {
    id: "froid",
    path: "/services/froid",
    title: "Froid & Climatisation",
    titleEn: "Cooling & Air Conditioning",
    tagline: "Un confort thermique maîtrisé toute l'année",
    taglineEn: "Controlled thermal comfort all year round",
    description:
      "Installation, entretien et dépannage de systèmes de climatisation et de froid. Nous garantissons un air frais et sain dans vos espaces de vie et de travail, avec un accompagnement en efficacité énergétique.",
    descriptionEn:
      "Installation, maintenance and repair of air conditioning and cooling systems. We guarantee fresh, healthy air in your living and working spaces, with energy-efficiency guidance.",
    bg: "from-cyan-600 to-cyan-900",
    icon: "❄️",
    image: "/images/services/climatisation.jpg",
    subPages: [
      { path: "/services/froid/installation", title: "Installation de Climatiseurs", titleEn: "AC Installation", short: "Split, multi-split, cassette", shortEn: "Split, multi-split, cassette", icon: "🌬️", bg: "from-cyan-400 to-cyan-700" },
      { path: "/services/froid/maintenance", title: "Entretien & Maintenance", titleEn: "Maintenance & Service", short: "Nettoyage & révision", shortEn: "Cleaning & servicing", icon: "🧼", bg: "from-teal-400 to-teal-700" },
      { path: "/services/froid/depannage", title: "Dépannage Frigorifique", titleEn: "Cooling Repairs", short: "Réparation en urgence", shortEn: "Emergency repairs", icon: "🧊", bg: "from-sky-400 to-sky-700" },
    ],
  },
  {
    id: "securite",
    path: "/services/securite",
    title: "Caméras de Surveillance & Alarmes",
    titleEn: "Surveillance Cameras & Alarms",
    tagline: "Protégez ce qui compte pour vous",
    taglineEn: "Protect what matters to you",
    description:
      "Sécurisez vos biens et vos proches avec nos solutions de vidéosurveillance et d'alarme. Caméras HD/4K, alarmes intrusion, contrôle d'accès : nous installons des systèmes performants et connectés, consultables à distance.",
    descriptionEn:
      "Secure your property and loved ones with our surveillance and alarm solutions. HD/4K cameras, intrusion alarms, access control: we install powerful, connected systems viewable remotely.",
    bg: "from-red-600 to-red-900",
    icon: "📹",
    image: "/images/services/securite.jpg",
    subPages: [
      { path: "/services/securite/videosurveillance", title: "Vidéosurveillance", titleEn: "Video Surveillance", short: "Caméras IP & HD 4K", shortEn: "IP & HD 4K cameras", icon: "🎥", bg: "from-red-400 to-red-700" },
      { path: "/services/securite/alarmes", title: "Systèmes d'Alarme", titleEn: "Alarm Systems", short: "Intrusion & périmétrique", shortEn: "Intrusion & perimeter", icon: "🔔", bg: "from-orange-400 to-orange-700" },
      { path: "/services/securite/acces", title: "Contrôle d'Accès", titleEn: "Access Control", short: "Badges, interphonie, portails", shortEn: "Badges, intercom, gates", icon: "🔐", bg: "from-rose-400 to-rose-700" },
    ],
  },
  {
    id: "eau",
    path: "/services/eau",
    title: "Eau & Hydraulique",
    titleEn: "Water & Hydraulics",
    tagline: "L'eau, source de vie et de développement",
    taglineEn: "Water, source of life and development",
    description:
      "Forages, adduction d'eau, irrigation et distribution hydraulique : nous concevons et réalisons des solutions complètes pour l'accès à l'eau potable et l'agriculture. De la pompe au réservoir surélevé, en passant par le goutte-à-goutte, nous rendons l'eau accessible partout.",
    descriptionEn:
      "Drilling, water supply, irrigation and hydraulic distribution: we design and build complete solutions for access to clean water and agriculture. From pumps to elevated tanks, including drip irrigation, we make water accessible everywhere.",
    bg: "from-sky-600 to-blue-900",
    icon: "💧",
    image: "/images/services/eau-hydraulique.jpg",
    subPages: [
      { path: "/services/eau/forage", title: "Forage & Adduction", titleEn: "Drilling & Water Supply", short: "Forages, puits & réseaux d'eau", shortEn: "Boreholes, wells & water networks", icon: "🕳️", bg: "from-sky-400 to-blue-600" },
      { path: "/services/eau/irrigation", title: "Irrigation Agricole", titleEn: "Agricultural Irrigation", short: "Goutte-à-goutte & aspersion", shortEn: "Drip & sprinkler systems", icon: "🌾", bg: "from-emerald-400 to-green-600" },
      { path: "/services/eau/reservoirs", title: "Réservoirs & Distribution", titleEn: "Tanks & Distribution", short: "Châteaux d'eau & surpresseurs", shortEn: "Water towers & boosters", icon: "🗼", bg: "from-indigo-400 to-indigo-700" },
    ],
  },
  {
    id: "drone",
    path: "/services/drone",
    title: "Géomatique par Drone",
    titleEn: "Drone Geomatics",
    tagline: "La précision vue du ciel",
    taglineEn: "Precision from above",
    description:
      "Cartographie aérienne, levés topographiques, inspection de toitures, surveillance de chantiers et modélisation 3D par drone. Nous offrons une vision aérienne précise et rapide pour vos projets solaires, de construction et d'aménagement.",
    descriptionEn:
      "Aerial mapping, topographical surveys, roof inspections, construction site monitoring and 3D modeling by drone. We provide a precise, fast aerial view for your solar, construction and land development projects.",
    bg: "from-teal-600 to-emerald-900",
    icon: "🛸",
    image: "/images/services/geomatique-drone.jpg",
    subPages: [
      { path: "/services/drone/cartographie", title: "Cartographie Aérienne", titleEn: "Aerial Mapping", short: "Plans, orthophotos & mesures", shortEn: "Maps, orthophotos & measurements", icon: "🗺️", bg: "from-teal-400 to-teal-700" },
      { path: "/services/drone/inspection", title: "Inspection par Drone", titleEn: "Drone Inspection", short: "Toitures, panneaux & infrastructures", shortEn: "Roofs, panels & infrastructure", icon: "🔍", bg: "from-emerald-400 to-emerald-700" },
      { path: "/services/drone/surveillance", title: "Suivi de Chantier", titleEn: "Site Monitoring", short: "Avancement & levés 3D", shortEn: "Progress & 3D surveys", icon: "📡", bg: "from-cyan-400 to-cyan-700" },
    ],
  },
];

/**
 * Groupes de services — 3 grandes familles
 * Chaque groupe regroupe plusieurs domaines.
 */
export interface ServiceGroup {
  id: string;
  title: string;
  titleEn: string;
  tagline: string;
  taglineEn: string;
  description: string;
  descriptionEn: string;
  icon: string;
  bg: string;
  domainIds: string[];
}

export const serviceGroups: ServiceGroup[] = [
  {
    id: "energie",
    title: "Énergie & Électricité",
    titleEn: "Energy & Electricity",
    tagline: "Produire et distribuer l'énergie",
    taglineEn: "Generate and distribute energy",
    description:
      "De la production solaire à la distribution électrique, en passant par le confort thermique : nous couvrons toute la chaîne énergétique de vos bâtiments et sites.",
    descriptionEn:
      "From solar production to electrical distribution, including thermal comfort: we cover the entire energy chain of your buildings and sites.",
    icon: "⚡",
    bg: "from-yellow-500 to-amber-700",
    domainIds: ["solaire", "electricite", "froid"],
  },
  {
    id: "ingenierie",
    title: "Ingénierie & Infrastructures",
    titleEn: "Engineering & Infrastructure",
    tagline: "Construire et aménager durablement",
    taglineEn: "Build and develop sustainably",
    description:
      "Construction, rénovation et accès à l'eau : nous concevons et réalisons les infrastructures qui soutiennent votre développement.",
    descriptionEn:
      "Construction, renovation and water access: we design and build the infrastructure that supports your development.",
    icon: "🏗️",
    bg: "from-stone-600 to-stone-900",
    domainIds: ["genie-civil", "eau"],
  },
  {
    id: "technologies",
    title: "Technologies & Géomatique",
    titleEn: "Technologies & Geomatics",
    tagline: "Innover et sécuriser avec la technologie",
    taglineEn: "Innovate and secure with technology",
    description:
      "Surveillance, alarmes et relevés aériens par drone : nous intégrons les technologies de pointe pour sécuriser et mesurer votre environnement.",
    descriptionEn:
      "Surveillance, alarms and aerial drone surveys: we integrate cutting-edge technologies to secure and measure your environment.",
    icon: "🛰️",
    bg: "from-teal-600 to-emerald-900",
    domainIds: ["drone", "securite"],
  },
];

/** Renvoie les groupes localisés selon la langue */
export function getLocalizedGroups(lang: Lang) {
  return serviceGroups.map((g) => ({
    ...g,
    title: lang === "en" ? g.titleEn : g.title,
    tagline: lang === "en" ? g.taglineEn : g.tagline,
    description: lang === "en" ? g.descriptionEn : g.description,
  }));
}

/** Renvoie les domaines d'un groupe, localisés */
export function getDomainsForGroup(group: ServiceGroup, lang: Lang) {
  const domains = getLocalizedDomains(lang);
  return domains.filter((d) => group.domainIds.includes(d.id));
}

/** Renvoie les domaines localisés selon la langue */
export function getLocalizedDomains(lang: Lang) {
  return serviceDomains.map((d) => ({
    ...d,
    title: lang === "en" ? d.titleEn : d.title,
    tagline: lang === "en" ? d.taglineEn : d.tagline,
    description: lang === "en" ? d.descriptionEn : d.description,
    subPages: d.subPages.map((sp) => ({
      ...sp,
      title: lang === "en" ? sp.titleEn : sp.title,
      short: lang === "en" ? sp.shortEn : sp.short,
    })),
  }));
}

export const getDomain = (id: string) =>
  serviceDomains.find((d) => d.id === id);
