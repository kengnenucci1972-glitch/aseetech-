import { Link } from "react-router-dom";
import ServiceLayout from "../../components/ServiceLayout";
import { useLanguage } from "../../context/LanguageContext";
import { getDomain } from "../../data/services";

const domain = getDomain("eau")!;

function useEn() {
  const { lang } = useLanguage();
  return lang === "en";
}

/* ================= FORAGE & ADDUCTION ================= */
export function ForagePage() {
  const sub = domain.subPages[0];
  const isEn = useEn();
  const page = {
    fr: {
      title: "Forage & Adduction d'eau",
      desc: "De la recherche de la nappe jusqu'au robinet : nous réalisons des forages et des réseaux d'adduction fiables, avec pompage solaire ou électrique.",
      types: "Nos types de forage",
      prestations: "Ce que comprend notre prestation",
      prestaList: [
        "Étude hydrogéologique et recherche de la nappe",
        "Forage manuel (jusqu'à 30m) et mécanique (jusqu'à 120m+)",
        "Équipement des puits et forages (tubage, crépine)",
        "Installation de pompes immergées (solaire ou électrique)",
        "Adduction d'eau potable pour maisons et villages",
        "Réseau de distribution vers les points d'eau et robinets",
        "Analyse et traitement de l'eau",
        "Maintenance et entretien des équipements",
      ],
      tip: "Bon à savoir",
      tipText: "Un forage bien réalisé dure 30 à 50 ans. L'équipement (pompe, panneaux) a une durée de vie de 10 à 15 ans.",
      cta: "Demander une étude de forage",
    },
    en: {
      title: "Drilling & Water Supply",
      desc: "From aquifer research to the tap: we build reliable boreholes and supply networks, with solar or electric pumping.",
      types: "Our drilling types",
      prestations: "What our service includes",
      prestaList: [
        "Hydrogeological study and aquifer research",
        "Manual drilling (up to 30m) and mechanical (up to 120m+)",
        "Well and borehole equipment (casing, screen)",
        "Submersible pump installation (solar or electric)",
        "Clean water supply for homes and villages",
        "Distribution network to water points and taps",
        "Water analysis and treatment",
        "Equipment maintenance and service",
      ],
      tip: "Good to know",
      tipText: "A well-built borehole lasts 30-50 years. The equipment (pump, panels) has a lifespan of 10-15 years.",
      cta: "Request a drilling study",
    },
  }[isEn ? "en" : "fr"];

  const types = [
    { nom: "Forage manuel", nomEn: "Manual drilling", desc: "Jusqu'à 30 mètres de profondeur. Économique, adapté aux nappes peu profondes.", descEn: "Up to 30 meters deep. Economical, suitable for shallow aquifers.", pour: "Petites maisons, jardins", pourEn: "Small homes, gardens", icon: "🕳️" },
    { nom: "Forage mécanique", nomEn: "Mechanical drilling", desc: "Jusqu'à 120 mètres et plus. Utilise une foreuse professionnelle.", descEn: "Up to 120 meters and more. Uses a professional drilling rig.", pour: "Villages, écoles, sites agricoles", pourEn: "Villages, schools, farm sites", icon: "🚜" },
    { nom: "Équipement complet", nomEn: "Complete equipment", desc: "Tubage, crépine, pompe immergée, panneaux et raccordement.", descEn: "Casing, screen, submersible pump, panels and connection.", pour: "Autonomie totale", pourEn: "Full autonomy", icon: "⚙️" },
  ];

  return (
    <ServiceLayout domain={domain} title={isEn ? sub.titleEn : sub.title}>
      <div className="mb-10 text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-400 to-blue-600 text-3xl shadow-lg">{sub.icon}</div>
        <h2 className="text-3xl font-bold text-gray-900">{page.title}</h2>
        <p className="mx-auto mt-3 max-w-2xl text-gray-600">{page.desc}</p>
      </div>

      <h3 className="mb-6 text-2xl font-bold text-gray-900">{page.types}</h3>
      <div className="grid gap-6 md:grid-cols-3">
        {types.map((t) => (
          <div key={t.nom} className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100 transition hover:shadow-lg">
            <div className="mb-3 text-4xl">{t.icon}</div>
            <h4 className="text-lg font-bold text-gray-900">{isEn ? t.nomEn : t.nom}</h4>
            <p className="mt-2 text-sm text-gray-600">{isEn ? t.descEn : t.desc}</p>
            <span className="mt-3 inline-block rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-700">🎯 {isEn ? t.pourEn : t.pour}</span>
          </div>
        ))}
      </div>

      <div className="mt-10">
        <h3 className="mb-5 text-2xl font-bold text-gray-900">{page.prestations}</h3>
        <div className="grid gap-3 rounded-2xl bg-white p-8 shadow-sm md:grid-cols-2">
          {page.prestaList.map((p) => (
            <div key={p} className="flex items-start gap-3">
              <svg className="mt-0.5 h-5 w-5 shrink-0 text-sky-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span className="text-gray-700">{p}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8 rounded-2xl bg-sky-50 p-6">
        <h3 className="font-bold text-sky-900">💧 {page.tip}</h3>
        <p className="mt-1 text-sm text-sky-800">{page.tipText}</p>
      </div>

      <div className="mt-8 text-center">
        <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-sky-700 px-8 py-4 font-bold text-white shadow-lg transition hover:bg-sky-600">{page.cta}</Link>
      </div>
    </ServiceLayout>
  );
}

/* ================= IRRIGATION ================= */
export function IrrigationPage() {
  const sub = domain.subPages[1];
  const isEn = useEn();
  const page = {
    fr: {
      title: "Irrigation pour une agriculture productive",
      desc: "Ne dépendez plus de la pluie ! Nos systèmes d'irrigation solaire vous permettent de cultiver toute l'année et de multiplier vos récoltes.",
      systems: "Nos systèmes d'irrigation",
      delivery: "Notre prestation complète",
      steps: [
        "Analyse de votre terrain et de vos cultures",
        "Calcul des besoins en eau (débit, pression)",
        "Choix de la source : forage, puits, cours d'eau, bassin",
        "Dimensionnement du pompage (solaire de préférence)",
        "Installation des tuyaux, goutteurs et arroseurs",
        "Mise en service et formation à l'utilisation",
      ],
      result: "Résultat concret",
      resultText: "Notre système d'irrigation à Mbe (Adamaoua) a transformé 3 hectares de terres dépendantes de la pluie en une exploitation arrosée toute l'année.",
      cta: "Étudier mon projet d'irrigation",
    },
    en: {
      title: "Irrigation for productive agriculture",
      desc: "No longer depend on rain! Our solar irrigation systems let you farm all year round and multiply your harvests.",
      systems: "Our irrigation systems",
      delivery: "Our complete service",
      steps: [
        "Analysis of your land and crops",
        "Water needs calculation (flow, pressure)",
        "Source choice: borehole, well, stream, basin",
        "Pumping sizing (solar preferred)",
        "Installation of pipes, drippers and sprinklers",
        "Commissioning and user training",
      ],
      result: "Concrete result",
      resultText: "Our irrigation system in Mbe (Adamaoua) transformed 3 hectares of rain-dependent land into a year-round irrigated farm.",
      cta: "Study my irrigation project",
    },
  }[isEn ? "en" : "fr"];

  const systemes = [
    { nom: "Goutte-à-goutte", nomEn: "Drip irrigation", desc: "Distribue l'eau directement aux racines. Économise jusqu'à 60% d'eau.", descEn: "Delivers water directly to roots. Saves up to 60% water.", pour: "Maraîchage, tomates, maïs", pourEn: "Market gardening, tomatoes, corn", icon: "💧" },
    { nom: "Aspersion", nomEn: "Sprinkler", desc: "Arrose en pluie fine sur une grande surface.", descEn: "Watering in fine rain over a large area.", pour: "Grandes parcelles, pelouses", pourEn: "Large plots, lawns", icon: "🌧️" },
    { nom: "Bassins & rétention", nomEn: "Basins & retention", desc: "Stockage de l'eau pour arroser même sans soleil.", descEn: "Water storage to irrigate even without sun.", pour: "Exploitations agricoles", pourEn: "Farm operations", icon: "🏞️" },
    { nom: "Pilotage automatique", nomEn: "Automatic control", desc: "Programmateur et capteurs pour arroser au bon moment.", descEn: "Programmer and sensors to water at the right time.", pour: "Exploitations modernes", pourEn: "Modern farms", icon: "⏱️" },
  ];

  return (
    <ServiceLayout domain={domain} title={isEn ? sub.titleEn : sub.title}>
      <div className="mb-10 text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-400 to-green-600 text-3xl shadow-lg">{sub.icon}</div>
        <h2 className="text-3xl font-bold text-gray-900">{page.title}</h2>
        <p className="mx-auto mt-3 max-w-2xl text-gray-600">{page.desc}</p>
      </div>

      <h3 className="mb-6 text-2xl font-bold text-gray-900">{page.systems}</h3>
      <div className="grid gap-6 md:grid-cols-2">
        {systemes.map((s) => (
          <div key={s.nom} className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100 transition hover:shadow-lg">
            <div className="mb-3 flex items-center gap-3">
              <span className="text-3xl">{s.icon}</span>
              <h4 className="text-lg font-bold text-gray-900">{isEn ? s.nomEn : s.nom}</h4>
            </div>
            <p className="text-sm text-gray-600">{isEn ? s.descEn : s.desc}</p>
            <span className="mt-3 inline-block rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">🎯 {isEn ? s.pourEn : s.pour}</span>
          </div>
        ))}
      </div>

      <div className="mt-10 rounded-3xl bg-gradient-to-br from-green-700 to-emerald-900 p-8">
        <h3 className="mb-5 text-xl font-bold text-white">{page.delivery}</h3>
        <ul className="space-y-3">
          {page.steps.map((e, i) => (
            <li key={e} className="flex items-start gap-3">
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/20 text-xs font-bold text-white">{i + 1}</span>
              <span className="text-green-50">{e}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-8 rounded-2xl bg-green-50 p-6">
        <h3 className="font-bold text-green-900">🌾 {page.result}</h3>
        <p className="mt-1 text-sm text-green-800">{page.resultText}</p>
      </div>

      <div className="mt-8 text-center">
        <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-green-700 px-8 py-4 font-bold text-white shadow-lg transition hover:bg-green-600">{page.cta}</Link>
      </div>
    </ServiceLayout>
  );
}

/* ================= RÉSERVOIRS & DISTRIBUTION ================= */
export function ReservoirsPage() {
  const sub = domain.subPages[2];
  const isEn = useEn();
  const page = {
    fr: {
      title: "Stockage & distribution de l'eau",
      desc: "Stockez l'eau quand elle est disponible et distribuez-la au bon moment : châteaux d'eau, réservoirs et réseaux performants.",
      result: "Notre réalisation à Mendou (Yaoundé)",
      resultText: "Nous avons installé une station de pompage solaire qui remplit 2 réservoirs surélevés, apportant l'eau à un village sans électricité ni eau courante.",
      cta: "Planifier mon stockage d'eau",
    },
    en: {
      title: "Water storage & distribution",
      desc: "Store water when available and distribute it at the right time: water towers, tanks and efficient networks.",
      result: "Our achievement in Mendou (Yaounde)",
      resultText: "We installed a solar pumping station filling 2 elevated tanks, bringing water to a village without electricity or running water.",
      cta: "Plan my water storage",
    },
  }[isEn ? "en" : "fr"];

  const solutions = [
    { nom: "Château d'eau surélevé", nomEn: "Elevated water tower", desc: "Réservoir sur tour. L'eau descend par gravité, sans pompe.", descEn: "Tank on a tower. Water flows by gravity, no pump.", pour: "Villages, écoles, hôpitaux", pourEn: "Villages, schools, hospitals", icon: "🗼" },
    { nom: "Réservoir au sol", nomEn: "Ground tank", desc: "Grande capacité avec surpresseur pour la distribution.", descEn: "Large capacity with booster pump for distribution.", pour: "Exploitations, sites agricoles", pourEn: "Farms, agricultural sites", icon: "🛢️" },
    { nom: "Surpresseur & réseau", nomEn: "Booster & network", desc: "Pompe surpresseur pour une pression constante.", descEn: "Booster pump for constant pressure.", pour: "Immeubles, maisons modernes", pourEn: "Buildings, modern homes", icon: "⚙️" },
    { nom: "Distribution gravitaire", nomEn: "Gravity distribution", desc: "Réseau alimenté par gravité depuis un point haut.", descEn: "Network fed by gravity from a high point.", pour: "Communautés rurales", pourEn: "Rural communities", icon: "🛤️" },
  ];

  return (
    <ServiceLayout domain={domain} title={isEn ? sub.titleEn : sub.title}>
      <div className="mb-10 text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-400 to-indigo-700 text-3xl shadow-lg">{sub.icon}</div>
        <h2 className="text-3xl font-bold text-gray-900">{page.title}</h2>
        <p className="mx-auto mt-3 max-w-2xl text-gray-600">{page.desc}</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {solutions.map((s) => (
          <div key={s.nom} className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100 transition hover:shadow-lg">
            <div className="mb-3 flex items-center gap-3">
              <span className="text-3xl">{s.icon}</span>
              <h4 className="text-lg font-bold text-gray-900">{isEn ? s.nomEn : s.nom}</h4>
            </div>
            <p className="text-sm text-gray-600">{isEn ? s.descEn : s.desc}</p>
            <span className="mt-3 inline-block rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">🎯 {isEn ? s.pourEn : s.pour}</span>
          </div>
        ))}
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {[
          { v: "10 000L", t: "Capacité villageoise", tEn: "Village capacity", d: "Pour plusieurs familles", dEn: "For several families" },
          { v: "30 000L", t: "Capacité collective", tEn: "Collective capacity", d: "Pour écoles et hôpitaux", dEn: "For schools and hospitals" },
          { v: "Gravitaire", t: "Sans électricité", tEn: "Without electricity", d: "L'eau descend naturellement", dEn: "Water flows naturally" },
        ].map((s) => (
          <div key={s.v} className="rounded-2xl bg-indigo-50 p-6 text-center">
            <p className="text-2xl font-extrabold text-indigo-700">{s.v}</p>
            <h4 className="mt-1 font-bold text-gray-900">{isEn ? s.tEn : s.t}</h4>
            <p className="mt-1 text-sm text-gray-500">{isEn ? s.dEn : s.d}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 rounded-2xl bg-indigo-50 p-6">
        <h3 className="font-bold text-indigo-900">🗼 {page.result}</h3>
        <p className="mt-1 text-sm text-indigo-800">{page.resultText}</p>
      </div>

      <div className="mt-8 text-center">
        <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-indigo-700 px-8 py-4 font-bold text-white shadow-lg transition hover:bg-indigo-600">{page.cta}</Link>
      </div>
    </ServiceLayout>
  );
}
