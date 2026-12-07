import { Link } from "react-router-dom";
import { LOGO_URL } from "../components/Logo";
import SocialLinks from "../components/SocialLinks";
import { useLanguage } from "../context/LanguageContext";
import { CONTACTS } from "../data/contacts";
import {
  getLocalizedGroups,
  getDomainsForGroup,
} from "../data/services";

const stats = [
  { value: "50+", label: "Projets réalisés", labelEn: "Projects completed" },
  { value: "100+", label: "Clients satisfaits", labelEn: "Happy clients" },
  { value: "5+", label: "Années d'expérience", labelEn: "Years of experience" },
  { value: "24/7", label: "Support technique", labelEn: "Technical support" },
];

export default function BrochurePage() {
  const { lang } = useLanguage();
  const isEn = lang === "en";
  const groups = getLocalizedGroups(lang);
  const handlePrint = () => window.print();

  const page = {
    fr: {
      badge: "Présentation de l'entreprise",
      title: "Notre Brochure",
      subtitle: "Présentation complète d'ASEE TECH — African Solar Energy Engineering Technology : nos domaines d'expertise, nos équipements et nos formations.",
      print: "Imprimer / Télécharger la brochure",
      who: "Qui sommes-nous ?",
      who1: "ASEE TECH — African Solar Energy Engineering Technology — est une entreprise basée à Yaoundé, au Cameroun. Nous accompagnons les particuliers, les entreprises et les collectivités dans leurs projets d'énergies renouvelables et de services techniques.",
      who2: "Notre mission : rendre l'énergie solaire et les services techniques de qualité accessibles à tous, tout en formant la prochaine génération de techniciens camerounais.",
      domainsTitle: "Nos trois familles d'expertise",
      ourServices: "Nos prestations",
      equipTitle: "Vente d'équipements",
      equipDesc: "Nous fournissons des équipements de qualité professionnelle : panneaux solaires, onduleurs, batteries, lampadaires, pompes, climatiseurs, caméras et accessoires.",
      equipNote: "Installation et garantie incluses sur demande.",
      trainingTitle: "Formation présentielle & pratique",
      trainingDesc: "Des formations professionnelles pour maîtriser les métiers de l'énergie solaire, de l'électricité, de la climatisation et de la sécurité. 70% de pratique, petits groupes, certificat remis.",
      trainingNote: "Groupes de 5 à 10 personnes maximum.",
      trust: "Ils nous ont fait confiance",
      trustDesc: "Systèmes d'irrigation solaire, stations de pompage, centrales hybrides, vidéosurveillance, installations électriques et constructions : nos projets couvrent tout le Cameroun.",
      seeAll: "Voir toutes nos réalisations",
      contactTitle: "Contactez-nous",
      contactDesc: "Un projet ? Une question ? Notre équipe vous répond rapidement.",
      freeQuote: "Devis gratuit & sans engagement",
      follow: "Suivez-nous sur les réseaux sociaux",
      coverTagline: "Énergie solaire · Électricité · Génie civil · Climatisation · Sécurité",
      coverAlt: "Champ de panneaux solaires",
      hours: "Lun-Sam",
      response: "Réponse sous 24h",
    },
    en: {
      badge: "Company presentation",
      title: "Our Brochure",
      subtitle: "Complete presentation of ASEE TECH — African Solar Energy Engineering Technology: our areas of expertise, equipment and training.",
      print: "Print / Download the brochure",
      who: "Who are we?",
      who1: "ASEE TECH — African Solar Energy Engineering Technology — is a company based in Yaounde, Cameroon. We support individuals, businesses and communities in their renewable energy and technical services projects.",
      who2: "Our mission: make solar energy and quality technical services accessible to everyone, while training the next generation of Cameroonian technicians.",
      domainsTitle: "Our three expertise families",
      ourServices: "Our services",
      equipTitle: "Equipment sales",
      equipDesc: "We supply professional-grade equipment: solar panels, inverters, batteries, streetlights, pumps, air conditioners, cameras and accessories.",
      equipNote: "Installation and warranty included on request.",
      trainingTitle: "Hands-on & practical training",
      trainingDesc: "Professional training to master solar energy, electricity, air conditioning and security trades. 70% practice, small groups, certificate awarded.",
      trainingNote: "Groups of 5 to 10 people maximum.",
      trust: "They trusted us",
      trustDesc: "Solar irrigation systems, pumping stations, hybrid plants, surveillance, electrical installations and constructions: our projects cover all of Cameroon.",
      seeAll: "See all our projects",
      contactTitle: "Contact us",
      contactDesc: "A project? A question? Our team responds quickly.",
      freeQuote: "Free quote & no obligation",
      follow: "Follow us on social media",
      coverTagline: "Solar energy · Electricity · Civil engineering · Air conditioning · Security",
      coverAlt: "Solar panel field",
      hours: "Mon-Sat",
      response: "Response within 24h",
    },
  }[lang];

  return (
    <div>
      {/* Header */}
      <section className="no-print relative overflow-hidden bg-green-950 py-16">
        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-yellow-400/10 blur-3xl" />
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
          <button
            onClick={handlePrint}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-yellow-400 px-6 py-3 font-semibold text-green-900 transition hover:bg-yellow-300"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
            </svg>
            {page.print}
          </button>
        </div>
      </section>

      {/* Couverture de la brochure */}
      <section className="bg-gray-50 py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl shadow-2xl print-full">
            <img
              src="https://images.pexels.com/photos/6876535/pexels-photo-6876535.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"
              alt={page.coverAlt}
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-green-950/85 via-green-900/75 to-green-950/95" />
            <div className="relative p-10 text-center sm:p-14">
              {/* Vrai logo sur cadre blanc */}
              <div className="mx-auto mb-6 flex w-fit items-center justify-center rounded-2xl bg-white p-5 shadow-2xl ring-1 ring-black/5">
                <img
                  src={LOGO_URL}
                  alt="ASEE TECH — African Solar Energy Engineering Technology"
                  className="h-24 w-auto object-contain sm:h-28"
                />
              </div>
              <p className="mx-auto mt-4 max-w-xl text-lg font-medium text-green-100">
                {page.coverTagline}
              </p>
              <div className="mx-auto mt-6 h-1 w-24 rounded bg-yellow-400" />
              <p className="mt-6 text-sm text-green-200">
                📍 {isEn ? CONTACTS.addressEn : CONTACTS.address} — {isEn ? CONTACTS.addressDetailEn : CONTACTS.addressDetail}
              </p>
              <p className="mt-1 text-sm text-green-200">
                📞 {CONTACTS.phone1} · ✉️ {CONTACTS.email}
              </p>
            </div>
          </div>

          {/* Intro */}
          <div className="mt-10 rounded-2xl bg-white p-10 shadow-sm">
            <h3 className="text-2xl font-bold text-gray-900">{page.who}</h3>
            <p className="mt-4 leading-relaxed text-gray-600">{page.who1}</p>
            <p className="mt-3 leading-relaxed text-gray-600">{page.who2}
            </p>

            {/* Stats */}
            <div className="mt-8 grid grid-cols-2 gap-6 md:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label} className="rounded-xl bg-green-50 p-4 text-center">
                  <div className="text-2xl font-bold text-green-700">{s.value}</div>
                  <div className="mt-1 text-xs text-gray-500">{isEn ? s.labelEn : s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Nos domaines */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h3 className="text-center text-2xl font-bold text-gray-900">
            {page.domainsTitle}
          </h3>
          <div className="mt-10 space-y-10">
            {groups.map((g) => {
              const gDomains = getDomainsForGroup(g, lang);
              return (
                <div key={g.id} className="overflow-hidden rounded-2xl border border-gray-100 shadow-sm">
                  <div className={`flex items-center gap-3 bg-gradient-to-r ${g.bg} px-6 py-4`}>
                    <span className="text-2xl">{g.icon}</span>
                    <h4 className="text-lg font-bold text-white">{g.title}</h4>
                  </div>
                  <div className="space-y-4 p-6">
                    {gDomains.map((d) => (
                      <div key={d.id} className="rounded-xl bg-gray-50 p-5">
                        <div className="flex items-center gap-3">
                          <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-2xl shadow-md ${d.bg}`}>
                            {d.icon}
                          </div>
                          <h5 className="text-lg font-bold text-gray-900">{d.title}</h5>
                        </div>
                        <p className="mt-2 text-sm leading-relaxed text-gray-600">{d.description}</p>
                        <ul className="mt-3 grid gap-1.5 sm:grid-cols-2">
                          {d.subPages.map((sp) => (
                            <li key={sp.path} className="flex items-center gap-2 text-sm text-gray-600">
                              <svg className="h-4 w-4 shrink-0 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                              </svg>
                              {sp.title}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Équipements & Formation */}
      <section className="bg-gray-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2">
            <div className="rounded-2xl bg-white p-10 shadow-sm">
              <div className="mb-4 text-4xl">🛒</div>
              <h4 className="text-xl font-bold text-gray-900">{page.equipTitle}</h4>
              <p className="mt-3 leading-relaxed text-gray-600">{page.equipDesc}</p>
              <p className="mt-3 font-medium text-green-700">{page.equipNote}</p>
            </div>
            <div className="rounded-2xl bg-white p-10 shadow-sm">
              <div className="mb-4 text-4xl">🎓</div>
              <h4 className="text-xl font-bold text-gray-900">{page.trainingTitle}</h4>
              <p className="mt-3 leading-relaxed text-gray-600">{page.trainingDesc}</p>
              <p className="mt-3 font-medium text-green-700">{page.trainingNote}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Nos réalisations */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h4 className="text-2xl font-bold text-gray-900">{page.trust}</h4>
          <p className="mx-auto mt-3 max-w-2xl text-gray-600">{page.trustDesc}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {(isEn
              ? ["Mbe", "Mendou", "Dschang", "Odza", "East", "Bastos", "Bafoussam", "Bamenda", "Olembe"]
              : ["Mbe", "Mendou", "Dschang", "Odza", "Est", "Bastos", "Bafoussam", "Bamenda", "Olembé"]
            ).map((lieu) => (
              <span key={lieu} className="rounded-full bg-green-50 px-4 py-2 text-sm font-medium text-green-700">
                {lieu}
              </span>
            ))}
          </div>
          <div className="no-print">
            <Link
              to="/realisations"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-green-700 px-8 py-3 font-semibold text-white shadow-lg transition hover:bg-green-600"
            >
              {page.seeAll}
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="bg-gradient-to-r from-green-800 to-emerald-700 py-16">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h4 className="text-3xl font-bold text-white">{page.contactTitle}</h4>
          <p className="mx-auto mt-3 max-w-xl text-lg text-green-100">{page.contactDesc}</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl bg-white/10 p-5 backdrop-blur-sm">
              <div className="text-2xl">📍</div>
              <p className="mt-2 text-sm font-medium text-white">{isEn ? CONTACTS.addressEn : CONTACTS.address}</p>
              <p className="text-xs text-green-200">{isEn ? CONTACTS.addressDetailEn : CONTACTS.addressDetail}</p>
            </div>
            <div className="rounded-xl bg-white/10 p-5 backdrop-blur-sm">
              <div className="text-2xl">📞</div>
              <p className="mt-2 text-sm font-medium text-white">{CONTACTS.phone1}</p>
              <p className="text-xs text-green-200">{page.hours}</p>
            </div>
            <div className="rounded-xl bg-white/10 p-5 backdrop-blur-sm">
              <div className="text-2xl">✉️</div>
              <p className="mt-2 text-sm font-medium text-white">{CONTACTS.email}</p>
              <p className="text-xs text-green-200">{page.response}</p>
            </div>
          </div>
          <div className="mt-8 inline-flex items-center gap-2 rounded-full bg-yellow-400 px-6 py-3 font-bold text-green-950">
            ✅ {page.freeQuote}
          </div>
          <div className="mt-8">
            <p className="mb-3 text-sm font-semibold text-green-200">{page.follow}</p>
            <SocialLinks className="justify-center" />
          </div>
        </div>
      </section>
    </div>
  );
}
