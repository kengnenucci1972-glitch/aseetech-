import { Link } from "react-router-dom";
import ScrollReveal from "../components/ScrollReveal";
import { useLanguage } from "../context/LanguageContext";

const trainings = [
  {
    title: "Installation Solaire Photovoltaïque",
    titleEn: "Photovoltaic Solar Installation",
    duration: "2 semaines",
    durationEn: "2 weeks",
    mode: "Présentiel & Pratique",
    modeEn: "Classroom & Hands-on",
    desc: "Apprenez à dimensionner, installer et entretenir un système solaire photovoltaïque. Formation pratique sur site avec du matériel réel.",
    descEn: "Learn to size, install and maintain a photovoltaic solar system. Practical training on-site with real equipment.",
    highlights: [
      "Dimensionnement panneaux & batteries",
      "Câblage et raccordement",
      "Mise en service et maintenance",
      "Normes de sécurité",
    ],
    highlightsEn: [
      "Panels & batteries sizing",
      "Wiring and connection",
      "Commissioning and maintenance",
      "Safety standards",
    ],
    photo: "/images/formations/formation-solaire-photovoltaique.jpg",
    icon: "☀️",
    color: "from-yellow-400 to-amber-600",
  },
  {
    title: "Électricité Bâtiment",
    titleEn: "Building Electricity",
    duration: "4 semaines",
    durationEn: "4 weeks",
    mode: "Présentiel & Pratique",
    modeEn: "Classroom & Hands-on",
    desc: "Maîtrisez l'installation électrique domestique et commerciale. Formation complète de la théorie à la pratique sur chantier école.",
    descEn: "Master residential and commercial electrical installation. Complete training from theory to practice on a training site.",
    highlights: [
      "Schémas électriques",
      "Installation de tableaux",
      "Mise à la terre",
      "Dépannage et diagnostic",
    ],
    highlightsEn: [
      "Electrical diagrams",
      "Panel installation",
      "Earthing",
      "Troubleshooting and diagnosis",
    ],
    photo: "https://i.ibb.co/27BQG8LW/collage-sans-text.png",
    icon: "⚡",
    color: "from-blue-400 to-blue-700",
  },
  {
    title: "Froid & Climatisation",
    titleEn: "Cooling & Air Conditioning",
    duration: "3 semaines",
    durationEn: "3 weeks",
    mode: "Présentiel & Pratique",
    modeEn: "Classroom & Hands-on",
    desc: "Formation complète sur l'installation, la maintenance et le dépannage des systèmes de climatisation et de froid.",
    descEn: "Complete training on the installation, maintenance and repair of air conditioning and cooling systems.",
    highlights: [
      "Installation de splits",
      "Manipulation des fluides frigorigènes",
      "Diagnostic des pannes",
      "Entretien préventif",
    ],
    highlightsEn: [
      "Split installation",
      "Refrigerant handling",
      "Fault diagnosis",
      "Preventive maintenance",
    ],
    photo: "https://i.ibb.co/hx75PgNM/royal-modifie.png",
    icon: "❄️",
    color: "from-cyan-400 to-cyan-700",
  },
  {
    title: "Installation Caméras & Alarmes",
    titleEn: "Cameras & Alarms Installation",
    duration: "1 semaine",
    durationEn: "1 week",
    mode: "Présentiel & Pratique",
    modeEn: "Classroom & Hands-on",
    desc: "Apprenez à installer et configurer des systèmes de vidéosurveillance et d'alarme. Formation pratique avec du matériel professionnel.",
    descEn: "Learn to install and configure surveillance and alarm systems. Practical training with professional equipment.",
    highlights: [
      "Caméras IP et analogiques",
      "Enregistreurs NVR/DVR",
      "Systèmes d'alarme",
      "Configuration à distance",
    ],
    highlightsEn: [
      "IP and analog cameras",
      "NVR/DVR recorders",
      "Alarm systems",
      "Remote configuration",
    ],
    icon: "📹",
    color: "from-red-400 to-red-700",
  },
];

const reasons = [
  { icon: "🛠️", title: "Formation pratique", titleEn: "Hands-on training", desc: "70% de pratique sur du matériel réel, pas seulement de la théorie.", descEn: "70% hands-on practice on real equipment, not just theory." },
  { icon: "👥", title: "Petits groupes", titleEn: "Small groups", desc: "Groupes de 5 à 10 apprenants maximum pour un suivi personnalisé.", descEn: "Groups of 5 to 10 learners maximum for personalized support." },
  { icon: "📜", title: "Certificat remis", titleEn: "Certificate awarded", desc: "Attestation de formation reconnue à la fin du programme.", descEn: "Recognized training certificate at the end of the program." },
  { icon: "🤝", title: "Accompagnement", titleEn: "Support", desc: "Suivi post-formation et conseils pour démarrer votre activité.", descEn: "Post-training follow-up and advice to start your business." },
];

export default function TrainingPage() {
  const { lang } = useLanguage();
  const isEn = lang === "en";

  const page = {
    fr: {
      badge: "Centre de formation",
      title: "Formation Présentielle & Pratique",
      subtitle:
        "Des formations professionnelles pour maîtriser les métiers de l'énergie solaire, de l'électricité, de la climatisation et de la sécurité. Devenez un technicien certifié.",
      why: "Pourquoi choisir notre formation ?",
      cta: "Prêt à vous former ?",
      ctaDesc: "Les places sont limitées pour garantir une formation de qualité. Inscrivez-vous dès maintenant.",
      ctaBtn: "Demander une inscription",
      register: "S'inscrire à cette formation",
    },
    en: {
      badge: "Training center",
      title: "Classroom & Practical Training",
      subtitle:
        "Professional training to master solar energy, electricity, air conditioning and security trades. Become a certified technician.",
      why: "Why choose our training?",
      cta: "Ready to get trained?",
      ctaDesc: "Places are limited to guarantee quality training. Register now.",
      ctaBtn: "Request registration",
      register: "Register for this training",
    },
  }[lang];

  return (
    <div>
      {/* Header */}
      <section className="relative overflow-hidden bg-green-950 py-20">
        <div className="absolute -left-24 -top-24 h-80 w-80 rounded-full bg-yellow-400/10 blur-3xl" />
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

      {/* Training cards */}
      <section className="bg-gray-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2">
            {trainings.map((t, i) => (
              <ScrollReveal key={t.title} delay={(i % 2) * 100}>
                <div className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-gray-100 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:ring-green-200">
                  {/* Image */}
                  {t.photo ? (
                    <div className="relative overflow-hidden">
                      <img
                        src={t.photo}
                        alt={isEn ? t.titleEn : t.title}
                        className="h-52 w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                      <span className="absolute left-4 top-4 flex items-center gap-2 rounded-full bg-white/90 px-3 py-1.5 text-xs font-bold text-gray-800 shadow backdrop-blur-sm">
                        <span className={`flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br text-xs ${t.color}`}>
                          {t.icon}
                        </span>
                        {isEn ? t.durationEn : t.duration}
                      </span>
                    </div>
                  ) : (
                    <div className={`flex h-52 items-center justify-center bg-gradient-to-br ${t.color}`}>
                      <span className="text-6xl drop-shadow-lg">{t.icon}</span>
                    </div>
                  )}

                  {/* Contenu */}
                  <div className="flex flex-1 flex-col p-7">
                    <div className="mb-3 flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                        {isEn ? t.durationEn : t.duration}
                      </span>
                      <span className="rounded-full bg-yellow-100 px-3 py-1 text-xs font-semibold text-yellow-700">
                        {isEn ? t.modeEn : t.mode}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">
                      {isEn ? t.titleEn : t.title}
                    </h3>
                    <p className="mt-2 leading-relaxed text-gray-600">
                      {isEn ? t.descEn : t.desc}
                    </p>
                    <ul className="mt-4 grid flex-1 grid-cols-2 gap-2">
                      {(isEn ? t.highlightsEn : t.highlights).map((h) => (
                        <li key={h} className="flex items-center gap-2 text-sm text-gray-600">
                          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-green-100 text-green-700">
                            ✓
                          </span>
                          {h}
                        </li>
                      ))}
                    </ul>
                    <Link
                      to="/inscription"
                      className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-green-700 px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-green-600"
                    >
                      {page.register}
                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </Link>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why train with us */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <h2 className="text-center text-3xl font-bold text-gray-900">
              {page.why}
            </h2>
          </ScrollReveal>
          <div className="mt-12 grid gap-8 md:grid-cols-4">
            {reasons.map((r, i) => (
              <ScrollReveal key={r.title} delay={i * 100}>
                <div className="rounded-2xl bg-gray-50 p-6 text-center ring-1 ring-gray-100 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-lg">
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-3xl">
                    {r.icon}
                  </div>
                  <h3 className="text-lg font-bold text-gray-900">
                    {isEn ? r.titleEn : r.title}
                  </h3>
                  <p className="mt-2 text-sm text-gray-500">
                    {isEn ? r.descEn : r.desc}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-gradient-to-br from-green-800 to-emerald-900 py-16">
        <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-yellow-400/10 blur-3xl" />
        <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <ScrollReveal>
            <h2 className="text-3xl font-bold text-white">
              {page.cta}
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-lg text-green-100">
              {page.ctaDesc}
            </p>
            <Link
              to="/inscription"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-yellow-400 px-8 py-4 font-bold text-green-950 shadow-xl shadow-yellow-400/25 transition hover:bg-yellow-300"
            >
              {page.ctaBtn}
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
