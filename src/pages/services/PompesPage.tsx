import { Link } from "react-router-dom";
import ServiceLayout from "../../components/ServiceLayout";
import { useLanguage } from "../../context/LanguageContext";
import { getDomain } from "../../data/services";

const domain = getDomain("solaire")!;
const sub = domain.subPages[2];

const applications = [
  { icon: "💧", titre: "Forage & puits", titreEn: "Boreholes & wells", desc: "Remontée de l'eau potable depuis les nappes profondes (jusqu'à 150 m).", descEn: "Raise clean water from deep aquifers (up to 150 m).", puissance: "1.5 - 7.5 kW" },
  { icon: "🌾", titre: "Irrigation agricole", titreEn: "Agricultural irrigation", desc: "Alimentation en eau de vos cultures : goutte-à-goutte, aspersion, bassins.", descEn: "Water supply for your crops: drip, sprinkler, basins.", puissance: "2.2 - 11 kW" },
  { icon: "🏠", titre: "Adduction villageoise", titreEn: "Village water supply", desc: "Alimentation de réservoirs surélevés pour la distribution aux habitations.", descEn: "Supply to elevated tanks for distribution to homes.", puissance: "1.5 - 5.5 kW" },
  { icon: "🐄", titre: "Abreuvement du bétail", titreEn: "Livestock watering", desc: "Approvisionnement en eau des élevages et des abreuvoirs.", descEn: "Water supply for farms and watering troughs.", puissance: "0.75 - 3 kW" },
];

const avantages = [
  "Zéro carburant : fonctionne uniquement avec le soleil",
  "Zéro bruit et zéro fumée",
  "Coût de fonctionnement quasi nul",
  "Autonomie complète même sans réseau électrique",
  "Faible maintenance (moteur brushless)",
  "Longue durée de vie (20+ ans pour les panneaux)",
];
const avantagesEn = [
  "Zero fuel: runs only on sunlight",
  "Zero noise and zero smoke",
  "Almost zero running cost",
  "Full autonomy even without grid",
  "Low maintenance (brushless motor)",
  "Long lifespan (20+ years for panels)",
];

const livraison = [
  "Étude du besoin en eau (débit, hauteur de refoulement)",
  "Choix de la pompe et des panneaux adaptés",
  "Forage ou raccordement au point d'eau existant",
  "Installation du groupe de pompage et des panneaux",
  "Réservoir de stockage et système de distribution",
  "Mise en service et formation des utilisateurs",
];
const livraisonEn = [
  "Water needs study (flow, head)",
  "Choice of suitable pump and panels",
  "Drilling or connection to existing water point",
  "Installation of pumping unit and panels",
  "Storage tank and distribution system",
  "Commissioning and user training",
];

export default function PompesPage() {
  const { lang } = useLanguage();
  const isEn = lang === "en";
  const title = isEn ? sub.titleEn : sub.title;

  const page = {
    fr: {
      introTitle: "Pompage de l'eau à l'énergie solaire",
      introDesc:
        "L'eau, même dans les zones les plus isolées. Nos stations de pompage solaire garantissent un approvisionnement en eau fiable, sans carburant et sans électricité.",
      apps: "Nos applications",
      power: "Puissance",
      advTitle: "Les avantages du solaire pour l'eau",
      deliveryTitle: "Notre prestation complète",
      cta: "Étudier mon projet d'eau",
    },
    en: {
      introTitle: "Water pumping with solar energy",
      introDesc:
        "Water, even in the most remote areas. Our solar pumping stations guarantee reliable water supply, without fuel or electricity.",
      apps: "Our applications",
      power: "Power",
      advTitle: "Advantages of solar for water",
      deliveryTitle: "Our complete service",
      cta: "Study my water project",
    },
  }[lang];

  return (
    <ServiceLayout domain={domain} title={title}>
      <div className="mb-10 text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-600 text-3xl shadow-lg">{sub.icon}</div>
        <h2 className="text-3xl font-bold text-gray-900">{page.introTitle}</h2>
        <p className="mx-auto mt-3 max-w-2xl text-gray-600">{page.introDesc}</p>
      </div>

      {/* Applications */}
      <h3 className="mb-6 text-2xl font-bold text-gray-900">{page.apps}</h3>
      <div className="grid gap-6 sm:grid-cols-2">
        {applications.map((a) => (
          <div key={a.titre} className="rounded-xl bg-white p-6 shadow-sm transition hover:shadow-md">
            <div className="mb-3 flex items-center gap-3">
              <span className="text-3xl">{a.icon}</span>
              <h4 className="text-lg font-bold text-gray-900">{isEn ? a.titreEn : a.titre}</h4>
            </div>
            <p className="text-sm text-gray-600">{isEn ? a.descEn : a.desc}</p>
            <span className="mt-3 inline-block rounded-full bg-cyan-50 px-3 py-1 text-xs font-medium text-cyan-700">
              {page.power} : {a.puissance}
            </span>
          </div>
        ))}
      </div>

      {/* Avantages + Livraison */}
      <div className="mt-14 grid gap-8 lg:grid-cols-2">
        <div className="rounded-xl bg-white p-8 shadow-sm">
          <h3 className="mb-4 text-xl font-bold text-gray-900">{page.advTitle}</h3>
          <ul className="space-y-3">
            {(isEn ? avantagesEn : avantages).map((a) => (
              <li key={a} className="flex items-start gap-3">
                <svg className="mt-0.5 h-5 w-5 shrink-0 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span className="text-gray-700">{a}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-xl bg-gradient-to-br from-cyan-700 to-blue-900 p-8">
          <h3 className="mb-4 text-xl font-bold text-white">{page.deliveryTitle}</h3>
          <ul className="space-y-3">
            {(isEn ? livraisonEn : livraison).map((l) => (
              <li key={l} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/20 text-xs font-bold text-white">✓</span>
                <span className="text-cyan-50">{l}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* CTA */}
      <div className="mt-12 text-center">
        <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-cyan-700 px-8 py-4 font-bold text-white shadow-lg transition hover:bg-cyan-600">
          {page.cta}
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </Link>
      </div>
    </ServiceLayout>
  );
}
