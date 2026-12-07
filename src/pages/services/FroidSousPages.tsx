import { Link } from "react-router-dom";
import ServiceLayout from "../../components/ServiceLayout";
import { useLanguage } from "../../context/LanguageContext";
import { getDomain } from "../../data/services";

const domain = getDomain("froid")!;

function useEn() {
  const { lang } = useLanguage();
  return lang === "en";
}

/* ================= INSTALLATION ================= */
export function FroidInstallationPage() {
  const sub = domain.subPages[0];
  const isEn = useEn();
  const page = {
    fr: {
      title: "Quel climatiseur choisir ?",
      desc: "Nous vous conseillons et installons le système le plus adapté à votre espace, votre budget et vos habitudes de consommation.",
      cta: "Demander un devis climatisation",
    },
    en: {
      title: "Which air conditioner to choose?",
      desc: "We advise and install the system best suited to your space, budget and consumption habits.",
      cta: "Request an AC quote",
    },
  }[isEn ? "en" : "fr"];

  const types = [
    { titre: "Split mural", titreEn: "Wall split", desc: "Le plus répandu, idéal pour chambres, salons et bureaux.", descEn: "The most common, ideal for bedrooms, living rooms and offices.", puissance: "9000 - 24000 BTU" },
    { titre: "Multi-split", titreEn: "Multi-split", desc: "Une unité extérieure pour plusieurs pièces.", descEn: "One outdoor unit for several rooms.", puissance: "2 à 5 unités" },
    { titre: "Cassette", titreEn: "Cassette", desc: "Encastré au plafond, parfait pour commerces et open-spaces.", descEn: "Recessed in ceiling, perfect for shops and open spaces.", puissance: "18000 - 48000 BTU" },
    { titre: "Gainable", titreEn: "Ducted", desc: "Distribution de l'air par gaines cachées.", descEn: "Air distribution through hidden ducts.", puissance: "Sur mesure" },
  ];

  const presta = [
    "Visite technique et calcul de la puissance (BTU)",
    "Choix du type d'appareil adapté à votre espace",
    "Fourniture et installation des unités",
    "Fixation murale solide et esthétique",
    "Raccordement frigorifique (tubes cuivre)",
    "Raccordement électrique et mise à la terre",
    "Mise en service, test et réglage",
    "Formation à l'utilisation de la télécommande",
  ];
  const prestaEn = [
    "Technical visit and power calculation (BTU)",
    "Choice of unit type suited to your space",
    "Supply and installation of units",
    "Solid, aesthetic wall mounting",
    "Cooling connection (copper tubes)",
    "Electrical connection and earthing",
    "Commissioning, testing and adjustment",
    "Remote control usage training",
  ];

  return (
    <ServiceLayout domain={domain} title={isEn ? sub.titleEn : sub.title}>
      <div className="mb-10 text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 to-cyan-700 text-3xl shadow-lg">{sub.icon}</div>
        <h2 className="text-3xl font-bold text-gray-900">{page.title}</h2>
        <p className="mx-auto mt-3 max-w-2xl text-gray-600">{page.desc}</p>
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        {types.map((t) => (
          <div key={t.titre} className="rounded-xl bg-white p-6 shadow-sm transition hover:shadow-md">
            <h4 className="text-lg font-bold text-cyan-700">{isEn ? t.titreEn : t.titre}</h4>
            <p className="mt-1 text-sm text-gray-600">{isEn ? t.descEn : t.desc}</p>
            <span className="mt-3 inline-block rounded-full bg-cyan-50 px-3 py-1 text-xs font-medium text-cyan-700">{t.puissance}</span>
          </div>
        ))}
      </div>
      <div className="mt-10">
        <h3 className="mb-5 text-2xl font-bold text-gray-900">{isEn ? "Our installation includes" : "Notre installation comprend"}</h3>
        <div className="grid gap-3 rounded-xl bg-white p-8 shadow-sm md:grid-cols-2">
          {(isEn ? prestaEn : presta).map((p) => (
            <div key={p} className="flex items-start gap-3">
              <svg className="mt-0.5 h-5 w-5 shrink-0 text-cyan-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span className="text-gray-700">{p}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-8 text-center">
        <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-cyan-700 px-8 py-4 font-bold text-white shadow-lg transition hover:bg-cyan-600">{page.cta}</Link>
      </div>
    </ServiceLayout>
  );
}

/* ================= MAINTENANCE ================= */
export function FroidMaintenancePage() {
  const sub = domain.subPages[1];
  const isEn = useEn();
  const page = {
    fr: {
      title: "L'entretien qui préserve votre investissement",
      desc: "Un climatiseur entretenu dure plus longtemps, consomme moins et diffuse un air plus sain.",
      freqTitle: "À quelle fréquence ?",
      freqText: "Nous recommandons un entretien tous les 6 à 12 mois selon l'utilisation et l'environnement. Nos contrats d'entretien vous garantissent une intervention régulière.",
      cta: "Souscrire un contrat d'entretien",
    },
    en: {
      title: "Maintenance that preserves your investment",
      desc: "A maintained AC lasts longer, uses less energy and delivers healthier air.",
      freqTitle: "How often?",
      freqText: "We recommend maintenance every 6 to 12 months depending on usage and environment. Our maintenance contracts guarantee regular service.",
      cta: "Subscribe to a maintenance contract",
    },
  }[isEn ? "en" : "fr"];

  const presta = [
    "Nettoyage complet des filtres et de l'unité intérieure",
    "Nettoyage de l'unité extérieure (condenseur)",
    "Contrôle du niveau de gaz réfrigérant",
    "Détection et réparation des fuites",
    "Vérification du fonctionnement du compresseur",
    "Contrôle des raccordements électriques",
    "Désinfection et traitement anti-bactérien",
    "Contrat d'entretien annuel ou semestriel",
  ];
  const prestaEn = [
    "Complete cleaning of filters and indoor unit",
    "Outdoor unit cleaning (condenser)",
    "Refrigerant level check",
    "Leak detection and repair",
    "Compressor operation check",
    "Electrical connections check",
    "Disinfection and antibacterial treatment",
    "Annual or semi-annual maintenance contract",
  ];

  return (
    <ServiceLayout domain={domain} title={isEn ? sub.titleEn : sub.title}>
      <div className="mb-10 text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-400 to-teal-700 text-3xl shadow-lg">{sub.icon}</div>
        <h2 className="text-3xl font-bold text-gray-900">{page.title}</h2>
        <p className="mx-auto mt-3 max-w-2xl text-gray-600">{page.desc}</p>
      </div>
      <div className="grid gap-3 rounded-xl bg-white p-8 shadow-sm md:grid-cols-2">
        {(isEn ? prestaEn : presta).map((p) => (
          <div key={p} className="flex items-start gap-3">
            <svg className="mt-0.5 h-5 w-5 shrink-0 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span className="text-gray-700">{p}</span>
          </div>
        ))}
      </div>
      <div className="mt-8 rounded-xl bg-teal-50 p-6">
        <h3 className="font-bold text-teal-900">📅 {page.freqTitle}</h3>
        <p className="mt-1 text-sm text-teal-800">{page.freqText}</p>
      </div>
      <div className="mt-8 text-center">
        <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-teal-700 px-8 py-4 font-bold text-white shadow-lg transition hover:bg-teal-600">{page.cta}</Link>
      </div>
    </ServiceLayout>
  );
}

/* ================= DÉPANNAGE ================= */
export function FroidDepannagePage() {
  const sub = domain.subPages[2];
  const isEn = useEn();
  const page = {
    fr: {
      title: "Dépannage rapide et efficace",
      desc: "Votre climatisation ou votre chambre froide ne fonctionne plus ? Nous intervenons vite pour rétablir votre confort ou votre production.",
      commercial: "Froid commercial et industriel",
      commercialText: "Nous dépannons également les chambres froides, vitrines réfrigérées et groupes frigorifiques. Pour les commerces, une panne = des pertes. Notre priorité est la rapidité.",
      cta: "Signaler une panne",
    },
    en: {
      title: "Fast and effective repairs",
      desc: "Your AC or cold room not working? We intervene quickly to restore your comfort or production.",
      commercial: "Commercial and industrial cooling",
      commercialText: "We also repair cold rooms, refrigerated display cases and chiller units. For businesses, a fault = losses. Our priority is speed.",
      cta: "Report a fault",
    },
  }[isEn ? "en" : "fr"];

  const presta = [
    "Diagnostic complet de la panne",
    "Réparation des fuites de gaz réfrigérant",
    "Recharge en fluide frigorigène",
    "Remplacement du compresseur",
    "Réparation des cartes électroniques",
    "Remplacement de pièces (ventilateurs, capteurs)",
    "Dépannage des chambres froides et frigos",
    "Intervention rapide en urgence",
  ];
  const prestaEn = [
    "Complete fault diagnosis",
    "Refrigerant leak repair",
    "Refrigerant recharge",
    "Compressor replacement",
    "Electronic board repair",
    "Part replacement (fans, sensors)",
    "Cold room and fridge repair",
    "Fast emergency intervention",
  ];

  return (
    <ServiceLayout domain={domain} title={isEn ? sub.titleEn : sub.title}>
      <div className="mb-10 text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-400 to-sky-700 text-3xl shadow-lg">{sub.icon}</div>
        <h2 className="text-3xl font-bold text-gray-900">{page.title}</h2>
        <p className="mx-auto mt-3 max-w-2xl text-gray-600">{page.desc}</p>
      </div>
      <div className="grid gap-3 rounded-xl bg-white p-8 shadow-sm md:grid-cols-2">
        {(isEn ? prestaEn : presta).map((p) => (
          <div key={p} className="flex items-start gap-3">
            <svg className="mt-0.5 h-5 w-5 shrink-0 text-sky-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span className="text-gray-700">{p}</span>
          </div>
        ))}
      </div>
      <div className="mt-8 rounded-xl bg-sky-50 p-6">
        <h3 className="font-bold text-sky-900">🧊 {page.commercial}</h3>
        <p className="mt-1 text-sm text-sky-800">{page.commercialText}</p>
      </div>
      <div className="mt-8 text-center">
        <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-sky-700 px-8 py-4 font-bold text-white shadow-lg transition hover:bg-sky-600">{page.cta}</Link>
      </div>
    </ServiceLayout>
  );
}
