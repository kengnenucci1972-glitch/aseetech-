import { Link } from "react-router-dom";
import ServiceLayout from "../../components/ServiceLayout";
import FaqAccordion from "../../components/FaqAccordion";
import { useLanguage } from "../../context/LanguageContext";
import { getDomain } from "../../data/services";
import { securiteFaqs, getFaqs } from "../../data/faqs";

const domain = getDomain("securite")!;

const subCards = [
  {
    path: "/services/securite/videosurveillance",
    title: "Vidéosurveillance",
    titleEn: "Video Surveillance",
    icon: "🎥",
    desc: "Caméras IP HD et 4K, enregistreurs, visualisation à distance sur téléphone ou écran. De jour comme de nuit.",
    descEn: "HD and 4K IP cameras, recorders, remote viewing on phone or screen. Day and night.",
    items: ["Caméras 2K/4K", "Vision nocturne", "Visualisation mobile", "Audio bidirectionnel"],
    itemsEn: ["2K/4K cameras", "Night vision", "Mobile viewing", "Two-way audio"],
  },
  {
    path: "/services/securite/alarmes",
    title: "Systèmes d'Alarme",
    titleEn: "Alarm Systems",
    icon: "🔔",
    desc: "Alarmes intrusion et périmétriques, détecteurs de mouvement, sirènes et notification immédiate sur téléphone.",
    descEn: "Intrusion and perimeter alarms, motion detectors, sirens and instant phone notification.",
    items: ["Détecteurs PIR", "Sirènes puissantes", "Alertes SMS", "Périmétrique"],
    itemsEn: ["PIR detectors", "Powerful sirens", "SMS alerts", "Perimeter"],
  },
  {
    path: "/services/securite/acces",
    title: "Contrôle d'Accès",
    titleEn: "Access Control",
    icon: "🔐",
    desc: "Contrôlez qui entre et sort : badges, codes, interphonie, portails automatiques et vidéophones.",
    descEn: "Control who comes in and out: badges, codes, intercoms, automatic gates and video doorbells.",
    items: ["Badges & codes", "Interphonie", "Portails automatiques", "Vidéophone"],
    itemsEn: ["Badges & codes", "Intercom", "Automatic gates", "Video doorbell"],
  },
];

const atouts = [
  { icon: "📱", title: "Surveillance à distance", titleEn: "Remote surveillance", desc: "Voyez ce qui se passe chez vous depuis n'importe où, en temps réel.", descEn: "See what's happening at your place from anywhere, in real time." },
  { icon: "🌙", title: "Vision nocturne", titleEn: "Night vision", desc: "Des images claires même dans l'obscurité totale.", descEn: "Clear images even in total darkness." },
  { icon: "🚨", title: "Alertes instantanées", titleEn: "Instant alerts", desc: "Notification immédiate sur votre téléphone en cas d'intrusion.", descEn: "Immediate notification on your phone in case of intrusion." },
  { icon: "🔒", title: "Dissuasion", titleEn: "Deterrence", desc: "La présence de caméras et d'alarmes dissuade les cambrioleurs.", descEn: "The presence of cameras and alarms deters burglars." },
];

export default function SecuritePage() {
  const { lang } = useLanguage();
  const isEn = lang === "en";
  const title = isEn ? domain.titleEn : domain.title;
  const faqs = getFaqs(securiteFaqs, lang);

  const page = {
    fr: {
      introTitle: "La sécurité, une priorité absolue",
      atoutsTitle: "Nos atouts sécurité",
      faq: "Questions fréquentes sur la sécurité",
      faqSub: "Caméras, alarmes, coûts : les réponses à vos questions.",
      cta: "Sécuriser mon bien",
      learn: "En savoir plus",
    },
    en: {
      introTitle: "Security, an absolute priority",
      atoutsTitle: "Our security strengths",
      faq: "Frequently asked questions about security",
      faqSub: "Cameras, alarms, costs: the answers to your questions.",
      cta: "Secure my property",
      learn: "Learn more",
    },
  }[lang];

  return (
    <ServiceLayout domain={domain} title={title}>
      <div className="mb-12 text-center">
        {domain.image && (
          <div className="relative mx-auto mb-6 h-56 w-full max-w-3xl overflow-hidden rounded-3xl shadow-lg sm:h-64">
            <img
              src={domain.image}
              alt={title}
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
            <span className="absolute bottom-4 left-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/20 text-3xl shadow-inner backdrop-blur-sm">
              {domain.icon}
            </span>
          </div>
        )}
        {!domain.image && (
          <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-red-500 to-red-900 text-4xl shadow-lg">
            {domain.icon}
          </div>
        )}
        <h2 className="text-3xl font-bold text-gray-900">{page.introTitle}</h2>
        <p className="mx-auto mt-4 max-w-3xl text-lg leading-relaxed text-gray-600">
          {isEn ? domain.descriptionEn : domain.description}
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-3">
        {subCards.map((sc) => (
          <Link key={sc.path} to={sc.path} className="group flex flex-col rounded-xl bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-red-50 text-3xl">{sc.icon}</div>
            <h3 className="text-xl font-bold text-gray-900">{isEn ? sc.titleEn : sc.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-gray-600">{isEn ? sc.descEn : sc.desc}</p>
            <ul className="mt-4 space-y-1.5">
              {(isEn ? sc.itemsEn : sc.items).map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm text-gray-600">
                  <svg className="h-4 w-4 shrink-0 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-red-700 transition group-hover:text-red-500">
              {page.learn}
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </span>
          </Link>
        ))}
      </div>

      <div className="mt-16">
        <h2 className="text-center text-2xl font-bold text-gray-900">{page.atoutsTitle}</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {atouts.map((a) => (
            <div key={a.title} className="rounded-xl bg-white p-6 text-center shadow-sm">
              <div className="mx-auto mb-3 text-4xl">{a.icon}</div>
              <h3 className="font-bold text-gray-900">{isEn ? a.titleEn : a.title}</h3>
              <p className="mt-1 text-sm text-gray-500">{isEn ? a.descEn : a.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-20">
        <FaqAccordion
          title={page.faq}
          subtitle={page.faqSub}
          items={faqs}
        />
      </div>

      <div className="mt-12 text-center">
        <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-red-700 px-8 py-4 font-bold text-white shadow-lg transition hover:bg-red-600">
          {page.cta}
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </Link>
      </div>
    </ServiceLayout>
  );
}
