import { Link } from "react-router-dom";
import ServiceLayout from "../../components/ServiceLayout";
import { useLanguage } from "../../context/LanguageContext";
import { getDomain } from "../../data/services";

const domain = getDomain("securite")!;

function useEn() {
  const { lang } = useLanguage();
  return lang === "en";
}

/* ================= VIDÉOSURVEILLANCE ================= */
export function VideosurveillancePage() {
  const sub = domain.subPages[0];
  const isEn = useEn();
  const page = {
    fr: {
      title: "Vidéosurveillance connectée",
      desc: "Gardez un œil sur votre maison, votre boutique ou votre entreprise à tout moment, où que vous soyez, directement depuis votre téléphone.",
      stepsTitle: "Comment ça marche ?",
      steps: [
        { t: "Analyse du site", d: "Identification des zones à surveiller." },
        { t: "Installation", d: "Pose des caméras, du câblage et de l'enregistreur." },
        { t: "Configuration", d: "Connexion à votre téléphone et alertes." },
      ],
      cta: "Demander une étude sécurité",
    },
    en: {
      title: "Connected video surveillance",
      desc: "Keep an eye on your home, shop or business at any time, from anywhere, directly from your phone.",
      stepsTitle: "How it works?",
      steps: [
        { t: "Site analysis", d: "Identifying areas to monitor." },
        { t: "Installation", d: "Camera, cabling and recorder installation." },
        { t: "Configuration", d: "Phone connection and alerts." },
      ],
      cta: "Request a security study",
    },
  }[isEn ? "en" : "fr"];

  const presta = [
    "Caméras IP HD 2K et 4K intérieures et extérieures",
    "Caméras avec audio bidirectionnel",
    "Caméras motorisées PTZ avec zoom",
    "Enregistreurs NVR/DVR avec stockage local",
    "Visualisation à distance sur téléphone ou PC",
    "Vision nocturne infrarouge",
    "Détection de mouvement avec alertes",
    "Installation discrète et soignée",
  ];
  const prestaEn = [
    "Indoor and outdoor IP HD 2K and 4K cameras",
    "Cameras with two-way audio",
    "PTZ motorized cameras with zoom",
    "NVR/DVR recorders with local storage",
    "Remote viewing on phone or PC",
    "Infrared night vision",
    "Motion detection with alerts",
    "Discreet, careful installation",
  ];

  return (
    <ServiceLayout domain={domain} title={isEn ? sub.titleEn : sub.title}>
      <div className="mb-10 text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-red-400 to-red-700 text-3xl shadow-lg">{sub.icon}</div>
        <h2 className="text-3xl font-bold text-gray-900">{page.title}</h2>
        <p className="mx-auto mt-3 max-w-2xl text-gray-600">{page.desc}</p>
      </div>
      <div className="grid gap-3 rounded-xl bg-white p-8 shadow-sm md:grid-cols-2">
        {(isEn ? prestaEn : presta).map((p) => (
          <div key={p} className="flex items-start gap-3">
            <svg className="mt-0.5 h-5 w-5 shrink-0 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span className="text-gray-700">{p}</span>
          </div>
        ))}
      </div>
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {page.steps.map((s, i) => (
          <div key={s.t} className="rounded-xl bg-red-50 p-6 text-center">
            <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-red-700 text-white">{i + 1}</div>
            <h3 className="font-bold text-gray-900">{s.t}</h3>
            <p className="mt-1 text-sm text-gray-600">{s.d}</p>
          </div>
        ))}
      </div>
      <div className="mt-8 text-center">
        <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-red-700 px-8 py-4 font-bold text-white shadow-lg transition hover:bg-red-600">{page.cta}</Link>
      </div>
    </ServiceLayout>
  );
}

/* ================= ALARMES ================= */
export function AlarmesPage() {
  const sub = domain.subPages[1];
  const isEn = useEn();
  const page = {
    fr: {
      title: "Une alarme qui réagit en votre absence",
      desc: "Détection d'intrusion, sirène dissuasive et alerte immédiate : votre logement ou votre commerce est protégé 24h/24.",
      how: "Comment ça marche ?",
      howText: "Quand vous armez l'alarme, les détecteurs surveillent votre espace. En cas d'intrusion, la sirène retentit et vous recevez une alerte instantanée sur votre téléphone.",
      cta: "Protéger mon espace",
    },
    en: {
      title: "An alarm that reacts in your absence",
      desc: "Intrusion detection, deterrent siren and instant alert: your home or business is protected 24/7.",
      how: "How does it work?",
      howText: "When you arm the alarm, detectors monitor your space. On intrusion, the siren sounds and you receive an instant alert on your phone.",
      cta: "Protect my space",
    },
  }[isEn ? "en" : "fr"];

  const presta = [
    "Centrale d'alarme avec clavier",
    "Détecteurs de mouvement (PIR) intérieurs",
    "Détecteurs périmétriques extérieurs",
    "Détecteurs d'ouverture (portes et fenêtres)",
    "Sirènes intérieures et extérieures puissantes",
    "Notification immédiate sur téléphone",
    "Télécommande et application mobile",
    "Détecteurs de fumée et de gaz en option",
  ];
  const prestaEn = [
    "Alarm control panel with keypad",
    "Indoor motion detectors (PIR)",
    "Outdoor perimeter detectors",
    "Opening detectors (doors and windows)",
    "Powerful indoor and outdoor sirens",
    "Instant phone notification",
    "Remote control and mobile app",
    "Smoke and gas detectors optional",
  ];

  return (
    <ServiceLayout domain={domain} title={isEn ? sub.titleEn : sub.title}>
      <div className="mb-10 text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-400 to-orange-700 text-3xl shadow-lg">{sub.icon}</div>
        <h2 className="text-3xl font-bold text-gray-900">{page.title}</h2>
        <p className="mx-auto mt-3 max-w-2xl text-gray-600">{page.desc}</p>
      </div>
      <div className="grid gap-3 rounded-xl bg-white p-8 shadow-sm md:grid-cols-2">
        {(isEn ? prestaEn : presta).map((p) => (
          <div key={p} className="flex items-start gap-3">
            <svg className="mt-0.5 h-5 w-5 shrink-0 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span className="text-gray-700">{p}</span>
          </div>
        ))}
      </div>
      <div className="mt-8 rounded-xl bg-orange-50 p-6">
        <h3 className="font-bold text-orange-900">🚨 {page.how}</h3>
        <p className="mt-1 text-sm text-orange-800">{page.howText}</p>
      </div>
      <div className="mt-8 text-center">
        <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-orange-700 px-8 py-4 font-bold text-white shadow-lg transition hover:bg-orange-600">{page.cta}</Link>
      </div>
    </ServiceLayout>
  );
}

/* ================= CONTRÔLE D'ACCÈS ================= */
export function ControleAccesPage() {
  const sub = domain.subPages[2];
  const isEn = useEn();
  const page = {
    fr: {
      title: "Maîtrisez les allées et venues",
      desc: "Badges, codes, interphonie, portails automatiques : ne laissez entrer que les personnes autorisées, et gardez une trace de chaque passage.",
      ideal: "Idéal pour",
      idealText: "Immeubles de bureaux, résidences sécurisées, entrepôts, écoles, cliniques et hôtels. Combinez contrôle d'accès et vidéosurveillance pour une protection complète.",
      cta: "Sécuriser mes accès",
    },
    en: {
      title: "Control comings and goings",
      desc: "Badges, codes, intercoms, automatic gates: only let authorized people in, and keep a record of every passage.",
      ideal: "Ideal for",
      idealText: "Office buildings, secure residences, warehouses, schools, clinics and hotels. Combine access control and surveillance for complete protection.",
      cta: "Secure my access",
    },
  }[isEn ? "en" : "fr"];

  const presta = [
    "Contrôle d'accès par badges",
    "Digicodes et claviers à code",
    "Interphonie et vidéophone",
    "Portails et barrières automatiques",
    "Gâches et serrures électriques",
    "Lecteurs d'empreintes et biométrie",
    "Gestion des accès par zone et horaire",
    "Historique des passages",
  ];
  const prestaEn = [
    "Badge access control",
    "Digicodes and keypads",
    "Intercom and video doorbell",
    "Automatic gates and barriers",
    "Electric strikes and locks",
    "Fingerprint readers and biometrics",
    "Zone and schedule access management",
    "Passage history",
  ];

  return (
    <ServiceLayout domain={domain} title={isEn ? sub.titleEn : sub.title}>
      <div className="mb-10 text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-rose-400 to-rose-700 text-3xl shadow-lg">{sub.icon}</div>
        <h2 className="text-3xl font-bold text-gray-900">{page.title}</h2>
        <p className="mx-auto mt-3 max-w-2xl text-gray-600">{page.desc}</p>
      </div>
      <div className="grid gap-3 rounded-xl bg-white p-8 shadow-sm md:grid-cols-2">
        {(isEn ? prestaEn : presta).map((p) => (
          <div key={p} className="flex items-start gap-3">
            <svg className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span className="text-gray-700">{p}</span>
          </div>
        ))}
      </div>
      <div className="mt-8 rounded-xl bg-rose-50 p-6">
        <h3 className="font-bold text-rose-900">🏢 {page.ideal}</h3>
        <p className="mt-1 text-sm text-rose-800">{page.idealText}</p>
      </div>
      <div className="mt-8 text-center">
        <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-rose-700 px-8 py-4 font-bold text-white shadow-lg transition hover:bg-rose-600">{page.cta}</Link>
      </div>
    </ServiceLayout>
  );
}
