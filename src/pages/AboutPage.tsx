import FaqAccordion from "../components/FaqAccordion";
import { LOGO_URL } from "../components/Logo";
import SocialLinks from "../components/SocialLinks";
import { useLanguage } from "../context/LanguageContext";
import { pourquoiNousFaqs, getFaqs } from "../data/faqs";

const values = [
  {
    title: "Qualité",
    titleEn: "Quality",
    desc: "Nous utilisons des équipements de haute qualité et respectons les normes les plus strictes.",
    descEn: "We use high-quality equipment and follow the strictest standards.",
    icon: (
      <svg className="h-8 w-8 text-green-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
      </svg>
    ),
  },
  {
    title: "Professionnalisme",
    titleEn: "Professionalism",
    desc: "Une équipe qualifiée et expérimentée à votre service.",
    descEn: "A qualified and experienced team at your service.",
    icon: (
      <svg className="h-8 w-8 text-green-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    title: "Proximité",
    titleEn: "Proximity",
    desc: "Basés à Yaoundé, nous intervenons rapidement dans toute la ville et au-delà.",
    descEn: "Based in Yaounde, we respond quickly throughout the city and beyond.",
    icon: (
      <svg className="h-8 w-8 text-green-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    title: "Innovation",
    titleEn: "Innovation",
    desc: "Nous restons à la pointe des technologies renouvelables.",
    descEn: "We stay at the forefront of renewable technologies.",
    icon: (
      <svg className="h-8 w-8 text-green-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
  },
];

const team = [
  {
    name: "Teumela Kengne Christian Nucci",
    role: "Directeur Général",
    roleEn: "General Manager",
    desc: "Fondateur d'ASEE TECH. Pilote la vision stratégique de l'entreprise et garantit l'excellence de chaque projet, du premier contact à la livraison.",
    descEn: "Founder of ASEE TECH. Drives the company's strategic vision and ensures excellence on every project, from first contact to delivery.",
    initials: "TK",
  },
  {
    name: "Tchinda Lionel Le Grand",
    role: "Responsable Technique",
    roleEn: "Technical Manager",
    desc: "Encadre les équipes techniques sur le terrain. Garant de la qualité des installations solaires, électriques, frigorifiques et de sécurité.",
    descEn: "Leads technical teams in the field. Guarantees the quality of solar, electrical, cooling and security installations.",
    initials: "TL",
  },
];

export default function AboutPage() {
  const { lang } = useLanguage();
  const isEn = lang === "en";
  const faqs = getFaqs(pourquoiNousFaqs, lang);

  const page = {
    fr: {
      badge: "Qui sommes-nous ?",
      title: "À Propos d'ASEE TECH",
      subtitle:
        "Votre partenaire de confiance pour les énergies renouvelables et les services techniques à Yaoundé et dans tout le Cameroun.",
      story: "Notre histoire",
      story1:
        "ASEE TECH — African Solar Energy Engineering Technology — est né de la volonté de rendre l'énergie solaire et les services techniques accessibles à tous au Cameroun. Basée à Yaoundé, notre entreprise s'est rapidement imposée comme un acteur incontournable grâce à la qualité de ses prestations et son engagement envers ses clients.",
      story2:
        "Nous couvrons tous les domaines de l'énergie solaire, de l'électricité, du génie civil, de la climatisation, de la sécurité et de l'eau. Nous proposons également la vente d'équipements et des formations pratiques pour former la prochaine génération de techniciens.",
      values: "Nos valeurs",
      team: "Notre équipe dirigeante",
      teamLabel: "Direction",
      social: "Suivez nos projets en direct",
      socialDesc:
        "Retrouvez nos réalisations, nos conseils techniques et nos formations sur nos réseaux sociaux.",
    },
    en: {
      badge: "Who we are",
      title: "About ASEE TECH",
      subtitle:
        "Your trusted partner for renewable energy and technical services in Yaounde and across Cameroon.",
      story: "Our story",
      story1:
        "ASEE TECH — African Solar Energy Engineering Technology — was born from the will to make solar energy and technical services accessible to everyone in Cameroon. Based in Yaounde, our company quickly established itself as a key player thanks to the quality of its services and its commitment to clients.",
      story2:
        "We cover solar energy, electricity, civil engineering, air conditioning, security and water. We also offer equipment sales and practical training to train the next generation of technicians.",
      values: "Our values",
      team: "Our leadership team",
      teamLabel: "Leadership",
      social: "Follow our projects live",
      socialDesc:
        "Find our projects, technical advice and training on our social media.",
    },
  }[lang];

  return (
    <div>
      {/* Header */}
      <section className="relative overflow-hidden bg-green-950 py-20">
        <div className="absolute -left-24 -top-24 h-80 w-80 rounded-full bg-yellow-400/10 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <div className="mx-auto mb-6 flex w-fit items-center justify-center rounded-2xl bg-white p-4 shadow-xl ring-1 ring-black/5">
            <img
              src={LOGO_URL}
              alt="ASEE TECH — African Solar Energy Engineering Technology"
              className="h-20 w-auto object-contain sm:h-24"
            />
          </div>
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

      {/* Story */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold text-gray-900">{page.story}</h2>
            <p className="mt-6 leading-relaxed text-gray-600">{page.story1}</p>
            <p className="mt-4 leading-relaxed text-gray-600">{page.story2}</p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-gray-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-3xl font-bold text-gray-900">
            {page.values}
          </h2>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <div key={v.title} className="rounded-xl bg-white p-6 text-center shadow-sm">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                  {v.icon}
                </div>
                <h3 className="text-lg font-bold text-gray-900">
                  {isEn ? v.titleEn : v.title}
                </h3>
                <p className="mt-2 text-sm text-gray-500">
                  {isEn ? v.descEn : v.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-green-700">
              {page.teamLabel}
            </span>
            <h2 className="mt-2 text-3xl font-bold text-gray-900">
              {page.team}
            </h2>
          </div>
          <div className="mx-auto mt-12 grid max-w-4xl gap-8 sm:grid-cols-2">
            {team.map((m) => (
              <div
                key={m.name}
                className="group rounded-3xl bg-gray-50 p-8 text-center shadow-sm ring-1 ring-gray-100 transition-all duration-300 hover:-translate-y-1.5 hover:bg-white hover:shadow-xl"
              >
                <div className="mx-auto mb-5 flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-green-700 to-emerald-600 text-3xl font-extrabold text-white shadow-lg ring-4 ring-white transition-transform duration-300 group-hover:scale-110">
                  {m.initials}
                </div>
                <h3 className="text-xl font-bold text-gray-900">{m.name}</h3>
                <p className="mt-1 inline-block rounded-full bg-green-100 px-4 py-1 text-sm font-bold text-green-800">
                  {isEn ? m.roleEn : m.role}
                </p>
                <p className="mt-4 leading-relaxed text-gray-500">
                  {isEn ? m.descEn : m.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Réseaux sociaux */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900">{page.social}</h2>
          <p className="mx-auto mt-3 max-w-xl text-gray-600">{page.socialDesc}</p>
          <div className="mt-6 flex justify-center">
            <SocialLinks size="lg" />
          </div>
        </div>
      </section>

      {/* Pourquoi nous choisir */}
      <section className="bg-gray-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FaqAccordion
            title={isEn ? "Why choose our company?" : "Pourquoi choisir notre entreprise ?"}
            subtitle={
              isEn
                ? "The answers to the questions you ask before trusting us with your project."
                : "Les réponses aux questions que vous vous posez avant de nous confier votre projet."
            }
            items={faqs}
          />
        </div>
      </section>
    </div>
  );
}
