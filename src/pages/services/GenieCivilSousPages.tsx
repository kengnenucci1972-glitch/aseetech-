import { Link } from "react-router-dom";
import ServiceLayout from "../../components/ServiceLayout";
import { useLanguage } from "../../context/LanguageContext";
import { getDomain } from "../../data/services";

const domain = getDomain("genie-civil")!;

function useEn() {
  const { lang } = useLanguage();
  return lang === "en";
}

/* ================= CONSTRUCTION ================= */
export function ConstructionPage() {
  const sub = domain.subPages[0];
  const isEn = useEn();
  const page = {
    fr: {
      title: "Construction de bâtiments neufs",
      desc: "Du premier coup de pioche à la remise des clés, nous construisons votre immeuble ou votre maison avec des matériaux de qualité et un suivi rigoureux.",
      stepsTitle: "Notre processus",
      steps: [
        { t: "Avant-projet", d: "Écoute de vos besoins, étude technique et devis détaillé." },
        { t: "Chantier", d: "Planning précis, équipes qualifiées et contrôle qualité continu." },
        { t: "Livraison", d: "Réception des travaux, garanties et assistance après-vente." },
      ],
      cta: "Demander un devis construction",
    },
    en: {
      title: "New building construction",
      desc: "From the first dig to the handover of keys, we build your building or home with quality materials and rigorous supervision.",
      stepsTitle: "Our process",
      steps: [
        { t: "Pre-project", d: "Listening to your needs, technical study and detailed quote." },
        { t: "Site", d: "Precise scheduling, qualified teams and continuous quality control." },
        { t: "Delivery", d: "Work acceptance, warranties and after-sales support." },
      ],
      cta: "Request a construction quote",
    },
  }[isEn ? "en" : "fr"];

  const presta = [
    "Étude de sol et fondations (semelles, radier, puits)",
    "Béton armé : poteaux, poutres, dalles et planchers",
    "Élévation des murs en parpaings ou briques",
    "Chape, enduits et étanchéité",
    "Toiture : charpente, couverture, gouttières",
    "Menuiseries : portes, fenêtres, aluminium",
    "Installation électrique et plomberie intégrées",
    "Finitions : carrelage, peinture, plafonds",
  ];
  const prestaEn = [
    "Soil study and foundations (footings, raft, piles)",
    "Reinforced concrete: columns, beams, slabs and floors",
    "Wall construction with blocks or bricks",
    "Screed, render and waterproofing",
    "Roofing: frame, covering, gutters",
    "Carpentry: doors, windows, aluminium",
    "Integrated electrical and plumbing installation",
    "Finishes: tiling, painting, ceilings",
  ];

  return (
    <ServiceLayout domain={domain} title={isEn ? sub.titleEn : sub.title}>
      <div className="mb-10 text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-stone-500 to-stone-800 text-3xl shadow-lg">{sub.icon}</div>
        <h2 className="text-3xl font-bold text-gray-900">{page.title}</h2>
        <p className="mx-auto mt-3 max-w-2xl text-gray-600">{page.desc}</p>
      </div>
      <div className="grid gap-3 rounded-xl bg-white p-8 shadow-sm md:grid-cols-2">
        {(isEn ? prestaEn : presta).map((p) => (
          <div key={p} className="flex items-start gap-3">
            <svg className="mt-0.5 h-5 w-5 shrink-0 text-stone-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span className="text-gray-700">{p}</span>
          </div>
        ))}
      </div>
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {page.steps.map((s, i) => (
          <div key={s.t} className="rounded-xl bg-stone-100 p-6 text-center">
            <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-stone-800 text-white">{i + 1}</div>
            <h3 className="font-bold text-gray-900">{s.t}</h3>
            <p className="mt-1 text-sm text-gray-600">{s.d}</p>
          </div>
        ))}
      </div>
      <div className="mt-8 text-center">
        <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-stone-800 px-8 py-4 font-bold text-white shadow-lg transition hover:bg-stone-700">{page.cta}</Link>
      </div>
    </ServiceLayout>
  );
}

/* ================= RÉNOVATION ================= */
export function RenovationPage() {
  const sub = domain.subPages[1];
  const isEn = useEn();
  const page = {
    fr: {
      title: "Rénovation et réhabilitation",
      desc: "Donnez une seconde vie à votre bâtiment : nous rénovons en profondeur pour un résultat moderne, sûr et durable.",
      tip: "Astuce",
      tipText: "Rénover en même temps électricité, plomberie et finitions permet de réaliser jusqu'à 30% d'économies par rapport à des travaux séparés.",
      cta: "Évaluer ma rénovation",
    },
    en: {
      title: "Renovation and rehabilitation",
      desc: "Give a second life to your building: we renovate in depth for a modern, safe and durable result.",
      tip: "Tip",
      tipText: "Renovating electricity, plumbing and finishes at the same time saves up to 30% compared to separate works.",
      cta: "Assess my renovation",
    },
  }[isEn ? "en" : "fr"];

  const presta = [
    "Diagnostic de l'état du bâtiment",
    "Reprise des structures (poutres, dalles, murs)",
    "Réfection de l'étanchéité des toitures et terrasses",
    "Remplacement de l'installation électrique",
    "Rénovation de la plomberie et des sanitaires",
    "Reprise du carrelage et des revêtements",
    "Peinture intérieure et extérieure",
    "Extension et surélévation",
  ];
  const prestaEn = [
    "Building condition assessment",
    "Structural repairs (beams, slabs, walls)",
    "Roof and terrace waterproofing",
    "Electrical installation replacement",
    "Plumbing and sanitary renovation",
    "Tiling and flooring rework",
    "Indoor and outdoor painting",
    "Extension and raising",
  ];

  return (
    <ServiceLayout domain={domain} title={isEn ? sub.titleEn : sub.title}>
      <div className="mb-10 text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-500 to-amber-800 text-3xl shadow-lg">{sub.icon}</div>
        <h2 className="text-3xl font-bold text-gray-900">{page.title}</h2>
        <p className="mx-auto mt-3 max-w-2xl text-gray-600">{page.desc}</p>
      </div>
      <div className="grid gap-3 rounded-xl bg-white p-8 shadow-sm md:grid-cols-2">
        {(isEn ? prestaEn : presta).map((p) => (
          <div key={p} className="flex items-start gap-3">
            <svg className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span className="text-gray-700">{p}</span>
          </div>
        ))}
      </div>
      <div className="mt-8 rounded-xl bg-amber-50 p-6">
        <h3 className="font-bold text-amber-900">🏠 {page.tip}</h3>
        <p className="mt-1 text-sm text-amber-800">{page.tipText}</p>
      </div>
      <div className="mt-8 text-center">
        <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-amber-700 px-8 py-4 font-bold text-white shadow-lg transition hover:bg-amber-600">{page.cta}</Link>
      </div>
    </ServiceLayout>
  );
}

/* ================= AMÉNAGEMENT ================= */
export function AmenagementPage() {
  const sub = domain.subPages[2];
  const isEn = useEn();
  const page = {
    fr: {
      title: "Aménagement intérieur et extérieur",
      desc: "Transformez vos espaces pour les rendre fonctionnels, confortables et esthétiques.",
      cta: "Planifier mon aménagement",
    },
    en: {
      title: "Indoor and outdoor fitting-out",
      desc: "Transform your spaces to make them functional, comfortable and aesthetic.",
      cta: "Plan my fitting-out",
    },
  }[isEn ? "en" : "fr"];

  const presta = [
    "Cloisons et faux plafonds",
    "Carrelage, faïence et marbre",
    "Peinture décorative",
    "Menuiserie : placards, cuisines, escaliers",
    "Terrasses, cours et allées",
    "Clôtures et portails",
    "Petit mobilier extérieur",
    "Décoration et finitions haut de gamme",
  ];
  const prestaEn = [
    "Partitions and false ceilings",
    "Tiling, earthenware and marble",
    "Decorative painting",
    "Carpentry: wardrobes, kitchens, stairs",
    "Terraces, courtyards and driveways",
    "Fences and gates",
    "Small outdoor furniture",
    "Decoration and high-end finishes",
  ];

  return (
    <ServiceLayout domain={domain} title={isEn ? sub.titleEn : sub.title}>
      <div className="mb-10 text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-800 text-3xl shadow-lg">{sub.icon}</div>
        <h2 className="text-3xl font-bold text-gray-900">{page.title}</h2>
        <p className="mx-auto mt-3 max-w-2xl text-gray-600">{page.desc}</p>
      </div>
      <div className="grid gap-3 rounded-xl bg-white p-8 shadow-sm md:grid-cols-2">
        {(isEn ? prestaEn : presta).map((p) => (
          <div key={p} className="flex items-start gap-3">
            <svg className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span className="text-gray-700">{p}</span>
          </div>
        ))}
      </div>
      <div className="mt-8 text-center">
        <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-emerald-700 px-8 py-4 font-bold text-white shadow-lg transition hover:bg-emerald-600">{page.cta}</Link>
      </div>
    </ServiceLayout>
  );
}
