import { Link } from "react-router-dom";
import ServiceLayout from "../../components/ServiceLayout";
import { useLanguage } from "../../context/LanguageContext";
import { getDomain } from "../../data/services";

const domain = getDomain("electricite")!;

function useEn() {
  const { lang } = useLanguage();
  return lang === "en";
}

/* ================= BATIMENT ================= */
export function ElectriciteBatimentPage() {
  const sub = domain.subPages[0];
  const isEn = useEn();
  const page = {
    fr: {
      title: "Électricité résidentielle et commerciale",
      desc: "Que vous construisiez, rénoviez ou équipiez un local commercial, nous réalisons une installation électrique sûre, esthétique et conforme.",
      tip: "Conseil",
      tipText: "Faites réaliser votre installation électrique pendant la construction ou la rénovation : les gaines encastrées sont bien plus simples à intégrer à ce stade.",
      cta: "Demander un devis",
    },
    en: {
      title: "Residential and commercial electricity",
      desc: "Whether you are building, renovating or equipping a commercial space, we deliver safe, aesthetic and compliant electrical installations.",
      tip: "Advice",
      tipText: "Have your electrical installation done during construction or renovation: embedded conduits are much easier to integrate at this stage.",
      cta: "Request a quote",
    },
  }[isEn ? "en" : "fr"];

  const presta = [
    "Installation complète de maisons, villas et appartements",
    "Tableaux électriques et coffrets de protection",
    "Câblage des circuits (prises, éclairage, cuisinière, clim)",
    "Mise à la terre et parafoudre",
    "Éclairage intérieur et extérieur (LED, spots, lustres)",
    "Installation de prises, interrupteurs et va-et-vient",
    "Interphonie et vidéophone",
    "Mise aux normes NF C 15-100",
  ];
  const prestaEn = [
    "Complete installation for homes, villas and apartments",
    "Electrical panels and protection enclosures",
    "Circuit wiring (sockets, lighting, cooker, AC)",
    "Earthing and surge protection",
    "Indoor and outdoor lighting (LED, spots, chandeliers)",
    "Sockets, switches and two-way switches installation",
    "Intercom and video doorbell",
    "NF C 15-100 compliance",
  ];

  return (
    <ServiceLayout domain={domain} title={isEn ? sub.titleEn : sub.title}>
      <div className="mb-10 text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-400 to-blue-700 text-3xl shadow-lg">{sub.icon}</div>
        <h2 className="text-3xl font-bold text-gray-900">{page.title}</h2>
        <p className="mx-auto mt-3 max-w-2xl text-gray-600">{page.desc}</p>
      </div>
      <div className="grid gap-3 rounded-xl bg-white p-8 shadow-sm md:grid-cols-2">
        {(isEn ? prestaEn : presta).map((p) => (
          <div key={p} className="flex items-start gap-3">
            <svg className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span className="text-gray-700">{p}</span>
          </div>
        ))}
      </div>
      <div className="mt-8 rounded-xl bg-blue-50 p-6">
        <h3 className="font-bold text-blue-900">💡 {page.tip}</h3>
        <p className="mt-1 text-sm text-blue-800">{page.tipText}</p>
      </div>
      <div className="mt-8 text-center">
        <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-blue-700 px-8 py-4 font-bold text-white shadow-lg transition hover:bg-blue-600">{page.cta}</Link>
      </div>
    </ServiceLayout>
  );
}

/* ================= INDUSTRIEL ================= */
export function ElectriciteIndustrielPage() {
  const sub = domain.subPages[1];
  const isEn = useEn();
  const page = {
    fr: {
      title: "Électricité pour l'industrie",
      desc: "Nous accompagnons les industries, usines et ateliers dans la réalisation et la sécurisation de leurs installations électriques de puissance.",
      why: "Pourquoi nous confier votre site ?",
      whyText: "Un arrêt de production coûte cher. Nos interventions sont rapides, planifiées pour minimiser l'impact sur votre activité, et réalisées dans le respect strict des règles de sécurité.",
      cta: "Parler de mon projet industriel",
    },
    en: {
      title: "Electricity for industry",
      desc: "We support industries, factories and workshops in building and securing their power electrical installations.",
      why: "Why trust us with your site?",
      whyText: "A production shutdown costs money. Our interventions are fast, scheduled to minimize impact on your activity, and carried out in strict compliance with safety rules.",
      cta: "Talk about my industrial project",
    },
  }[isEn ? "en" : "fr"];

  const presta = [
    "Installation d'armoires et coffrets industriels",
    "Câblage triphasé et distribution de puissance",
    "Moteurs électriques et démarreurs",
    "Automatismes et programmation de base",
    "Éclairage industriel haute intensité",
    "Correction du facteur de puissance",
    "Mise en conformité des installations existantes",
    "Études et schémas électriques",
  ];
  const prestaEn = [
    "Industrial switchboards and enclosures",
    "Three-phase wiring and power distribution",
    "Electric motors and starters",
    "Automation and basic programming",
    "High-intensity industrial lighting",
    "Power factor correction",
    "Compliance of existing installations",
    "Studies and electrical diagrams",
  ];

  return (
    <ServiceLayout domain={domain} title={isEn ? sub.titleEn : sub.title}>
      <div className="mb-10 text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-400 to-indigo-700 text-3xl shadow-lg">{sub.icon}</div>
        <h2 className="text-3xl font-bold text-gray-900">{page.title}</h2>
        <p className="mx-auto mt-3 max-w-2xl text-gray-600">{page.desc}</p>
      </div>
      <div className="grid gap-3 rounded-xl bg-white p-8 shadow-sm md:grid-cols-2">
        {(isEn ? prestaEn : presta).map((p) => (
          <div key={p} className="flex items-start gap-3">
            <svg className="mt-0.5 h-5 w-5 shrink-0 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span className="text-gray-700">{p}</span>
          </div>
        ))}
      </div>
      <div className="mt-8 rounded-xl bg-indigo-50 p-6">
        <h3 className="font-bold text-indigo-900">🏭 {page.why}</h3>
        <p className="mt-1 text-sm text-indigo-800">{page.whyText}</p>
      </div>
      <div className="mt-8 text-center">
        <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-indigo-700 px-8 py-4 font-bold text-white shadow-lg transition hover:bg-indigo-600">{page.cta}</Link>
      </div>
    </ServiceLayout>
  );
}

/* ================= DÉPANNAGE ================= */
export function ElectriciteDepannagePage() {
  const sub = domain.subPages[2];
  const isEn = useEn();
  const page = {
    fr: {
      title: "Dépannage et entretien électrique",
      desc: "Une panne ? Un doute sur la sécurité de votre installation ? Nos techniciens interviennent rapidement pour diagnostiquer et résoudre le problème.",
      warning: "Signes d'alerte à ne pas ignorer",
      warningText: "Odeur de brûlé, prises ou interrupteurs chauds, étincelles, disjoncteurs qui sautent régulièrement : contactez-nous sans attendre. Ces signes peuvent indiquer un risque d'incendie.",
      cta: "Demander une intervention",
    },
    en: {
      title: "Electrical troubleshooting and maintenance",
      desc: "A fault? Doubting your installation's safety? Our technicians respond quickly to diagnose and solve the problem.",
      warning: "Warning signs not to ignore",
      warningText: "Burning smell, hot sockets or switches, sparks, breakers that trip regularly: contact us without delay. These signs may indicate a fire risk.",
      cta: "Request an intervention",
    },
  }[isEn ? "en" : "fr"];

  const presta = [
    "Dépannage panne et coupure de courant",
    "Recherche de pannes (circuits, prises, éclairage)",
    "Remplacement de disjoncteurs et fusibles",
    "Réparation de courts-circuits",
    "Mise en sécurité d'installations dangereuses",
    "Contrats d'entretien préventif",
    "Maintenance de tableaux électriques",
    "Vérification des mises à la terre",
  ];
  const prestaEn = [
    "Fault and power outage repair",
    "Fault finding (circuits, sockets, lighting)",
    "Breaker and fuse replacement",
    "Short circuit repair",
    "Safety upgrades for dangerous installations",
    "Preventive maintenance contracts",
    "Electrical panel maintenance",
    "Earthing checks",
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
      <div className="mt-8 rounded-xl bg-amber-50 p-6">
        <h3 className="font-bold text-amber-900">⚠️ {page.warning}</h3>
        <p className="mt-1 text-sm text-amber-800">{page.warningText}</p>
      </div>
      <div className="mt-8 text-center">
        <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-sky-700 px-8 py-4 font-bold text-white shadow-lg transition hover:bg-sky-600">{page.cta}</Link>
      </div>
    </ServiceLayout>
  );
}
