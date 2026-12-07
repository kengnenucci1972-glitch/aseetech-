import { Link } from "react-router-dom";
import ServiceLayout from "../../components/ServiceLayout";
import { useLanguage } from "../../context/LanguageContext";
import { getDomain } from "../../data/services";

const domain = getDomain("drone")!;

function useEn() {
  const { lang } = useLanguage();
  return lang === "en";
}

/* ================= CARTOGRAPHIE AÉRIENNE ================= */
export function CartographiePage() {
  const sub = domain.subPages[0];
  const isEn = useEn();
  const page = {
    fr: {
      title: "Cartographie aérienne par drone",
      desc: "Des plans précis de vos terrains en quelques heures. Parfait pour les études préalables de construction, d'aménagement et de projets solaires.",
      livrables: "Nos livrables",
      livrablesList: [
        "Orthophotos haute résolution (2-5 cm/pixel)",
        "Plans topographiques cotés",
        "Courbes de niveau et MNT (modèle numérique de terrain)",
        "Calcul de superficies et de volumes",
        "Modèles 3D du terrain",
        "Points de contrôle GPS (PPK/RTK)",
      ],
      usages: "Domaines d'application",
      usagesList: [
        "Études préalables à la construction",
        "Projets solaires au sol (étude de terrain)",
        "Aménagement foncier et urbain",
        "Agriculture de précision",
        "Gestion des ressources naturelles",
      ],
      cta: "Demander un levé topographique",
    },
    en: {
      title: "Aerial mapping by drone",
      desc: "Accurate plans of your land in just hours. Perfect for pre-construction studies, land development and solar projects.",
      livrables: "Our deliverables",
      livrablesList: [
        "High-resolution orthophotos (2-5 cm/pixel)",
        "Annotated topographic plans",
        "Contour lines and DTM (digital terrain model)",
        "Area and volume calculations",
        "3D terrain models",
        "GPS control points (PPK/RTK)",
      ],
      usages: "Application areas",
      usagesList: [
        "Pre-construction studies",
        "Ground solar projects (terrain study)",
        "Land and urban development",
        "Precision agriculture",
        "Natural resource management",
      ],
      cta: "Request a topographic survey",
    },
  }[isEn ? "en" : "fr"];

  return (
    <ServiceLayout domain={domain} title={isEn ? sub.titleEn : sub.title}>
      <div className="mb-10 text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-400 to-teal-700 text-3xl shadow-lg">{sub.icon}</div>
        <h2 className="text-3xl font-bold text-gray-900">{page.title}</h2>
        <p className="mx-auto mt-3 max-w-2xl text-gray-600">{page.desc}</p>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        <div className="rounded-2xl bg-white p-8 shadow-sm ring-1 ring-gray-100">
          <h3 className="mb-4 text-xl font-bold text-gray-900">{page.livrables}</h3>
          <ul className="space-y-3">
            {page.livrablesList.map((l) => (
              <li key={l} className="flex items-start gap-3">
                <svg className="mt-0.5 h-5 w-5 shrink-0 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span className="text-gray-700">{l}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl bg-gradient-to-br from-teal-700 to-emerald-900 p-8">
          <h3 className="mb-4 text-xl font-bold text-white">{page.usages}</h3>
          <ul className="space-y-3">
            {page.usagesList.map((u) => (
              <li key={u} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/20 text-xs font-bold text-white">✓</span>
                <span className="text-teal-50">{u}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-8 text-center">
        <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-teal-700 px-8 py-4 font-bold text-white shadow-lg transition hover:bg-teal-600">{page.cta}</Link>
      </div>
    </ServiceLayout>
  );
}

/* ================= INSPECTION PAR DRONE ================= */
export function InspectionPage() {
  const sub = domain.subPages[1];
  const isEn = useEn();
  const page = {
    fr: {
      title: "Inspection par drone",
      desc: "Inspectez toitures, panneaux solaires et infrastructures sans risque ni échafaudage. Détection rapide des anomalies grâce aux caméras HD et thermiques.",
      types: "Types d'inspections",
      typesList: [
        "Inspection thermique de panneaux solaires (détection de points chauds)",
        "Toitures : état, étanchéité, dommages après intempéries",
        "Lignes et pylônes électriques",
        "Ponts, bâtiments et structures industrielles",
        "Réservoirs et installations de stockage",
        "Chantiers en hauteur et zones dangereuses",
      ],
      benef: "Avantages de l'inspection par drone",
      benefText: "Nos drones atteignent les zones difficiles d'accès en toute sécurité, produisent des rapports visuels détaillés et réduisent drastiquement les coûts et les délais d'inspection par rapport aux méthodes traditionnelles.",
      cta: "Programmer une inspection",
    },
    en: {
      title: "Drone inspection",
      desc: "Inspect roofs, solar panels and infrastructure without risk or scaffolding. Rapid anomaly detection using HD and thermal cameras.",
      types: "Inspection types",
      typesList: [
        "Thermal inspection of solar panels (hot spot detection)",
        "Roofs: condition, waterproofing, storm damage",
        "Power lines and pylons",
        "Bridges, buildings and industrial structures",
        "Tanks and storage facilities",
        "High-rise sites and hazardous areas",
      ],
      benef: "Benefits of drone inspection",
      benefText: "Our drones reach hard-to-access areas safely, produce detailed visual reports and drastically reduce inspection costs and delays compared to traditional methods.",
      cta: "Schedule an inspection",
    },
  }[isEn ? "en" : "fr"];

  return (
    <ServiceLayout domain={domain} title={isEn ? sub.titleEn : sub.title}>
      <div className="mb-10 text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-400 to-emerald-700 text-3xl shadow-lg">{sub.icon}</div>
        <h2 className="text-3xl font-bold text-gray-900">{page.title}</h2>
        <p className="mx-auto mt-3 max-w-2xl text-gray-600">{page.desc}</p>
      </div>

      <div className="grid gap-3 rounded-2xl bg-white p-8 shadow-sm md:grid-cols-2">
        {page.typesList.map((t) => (
          <div key={t} className="flex items-start gap-3">
            <svg className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span className="text-gray-700">{t}</span>
          </div>
        ))}
      </div>

      <div className="mt-8 rounded-2xl bg-emerald-50 p-6">
        <h3 className="font-bold text-emerald-900">🔍 {page.benef}</h3>
        <p className="mt-1 text-sm text-emerald-800">{page.benefText}</p>
      </div>

      <div className="mt-8 text-center">
        <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-emerald-700 px-8 py-4 font-bold text-white shadow-lg transition hover:bg-emerald-600">{page.cta}</Link>
      </div>
    </ServiceLayout>
  );
}

/* ================= SUIVI DE CHANTIER ================= */
export function SuiviChantierPage() {
  const sub = domain.subPages[2];
  const isEn = useEn();
  const page = {
    fr: {
      title: "Suivi de chantier par drone",
      desc: "Un œil dans le ciel pour suivre l'avancement de vos travaux : relevés réguliers, volumes calculés et historique visuel complet de votre projet.",
      methodes: "Ce que nous mesurons",
      methodesList: [
        "Progression des travaux par rapport au planning",
        "Volumes de terrassement et de déblais/remblais",
        "Modèles 3D comparatifs avant/après",
        "Contrôle qualité des ouvrages",
        "Rapports photographiques périodiques",
        "Documents de suivi pour les parties prenantes",
      ],
      frequence: "Fréquence des missions",
      frequenceText: "Nous proposons des missions ponctuelles ou des contrats de suivi régulier (hebdomadaire, mensuel ou trimestriel) selon la durée et la taille de votre chantier.",
      cta: "Planifier le suivi de mon chantier",
    },
    en: {
      title: "Construction site monitoring by drone",
      desc: "An eye in the sky to track your work progress: regular surveys, calculated volumes and a complete visual history of your project.",
      methodes: "What we measure",
      methodesList: [
        "Work progress vs. schedule",
        "Earthwork and cut/fill volumes",
        "Comparative before/after 3D models",
        "Quality control of structures",
        "Periodic photographic reports",
        "Tracking documents for stakeholders",
      ],
      frequence: "Mission frequency",
      frequenceText: "We offer one-off missions or regular monitoring contracts (weekly, monthly or quarterly) depending on the duration and size of your site.",
      cta: "Plan my site monitoring",
    },
  }[isEn ? "en" : "fr"];

  return (
    <ServiceLayout domain={domain} title={isEn ? sub.titleEn : sub.title}>
      <div className="mb-10 text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 to-cyan-700 text-3xl shadow-lg">{sub.icon}</div>
        <h2 className="text-3xl font-bold text-gray-900">{page.title}</h2>
        <p className="mx-auto mt-3 max-w-2xl text-gray-600">{page.desc}</p>
      </div>

      <div className="grid gap-3 rounded-2xl bg-white p-8 shadow-sm md:grid-cols-2">
        {page.methodesList.map((m) => (
          <div key={m} className="flex items-start gap-3">
            <svg className="mt-0.5 h-5 w-5 shrink-0 text-cyan-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span className="text-gray-700">{m}</span>
          </div>
        ))}
      </div>

      <div className="mt-8 rounded-2xl bg-cyan-50 p-6">
        <h3 className="font-bold text-cyan-900">📡 {page.frequence}</h3>
        <p className="mt-1 text-sm text-cyan-800">{page.frequenceText}</p>
      </div>

      <div className="mt-8 text-center">
        <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-cyan-700 px-8 py-4 font-bold text-white shadow-lg transition hover:bg-cyan-600">{page.cta}</Link>
      </div>
    </ServiceLayout>
  );
}
