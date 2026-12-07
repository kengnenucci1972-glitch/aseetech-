import { Link } from "react-router-dom";
import FaqAccordion from "../components/FaqAccordion";
import ScrollReveal from "../components/ScrollReveal";
import { useLanguage } from "../context/LanguageContext";
import { pourquoiNousFaqs, getFaqs } from "../data/faqs";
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

export default function HomePage() {
  const { lang, t } = useLanguage();
  const isEn = lang === "en";
  const groups = getLocalizedGroups(lang);
  const faqs = getFaqs(pourquoiNousFaqs, lang);
  return (
    <div>
      {/* ===== HERO ===== */}
      <section className="relative overflow-hidden bg-green-950">
        {/* Image de fond */}
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/4254164/pexels-photo-4254164.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"
            alt="Installation de panneaux solaires"
            className="h-full w-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-green-950 via-green-950/85 to-green-900/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-green-950 via-transparent to-transparent" />
        </div>

        {/* Contenu */}
        <div className="relative mx-auto max-w-7xl px-4 pb-24 pt-20 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <div className="animate-fade-up mb-5 inline-flex items-center gap-2 rounded-full border border-yellow-400/30 bg-yellow-400/10 px-4 py-1.5 text-sm font-medium text-yellow-300 backdrop-blur-sm">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-yellow-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-yellow-400" />
                </span>
                {t.home.badge}
              </div>

              <h1 className="animate-fade-up delay-100 text-4xl font-extrabold leading-[1.1] text-white sm:text-5xl lg:text-6xl">
                {t.home.heroTitle1}{" "}
                <span className="bg-gradient-to-r from-yellow-300 to-yellow-500 bg-clip-text text-transparent">
                  {t.home.heroTitle2}
                </span>
              </h1>

              <p className="animate-fade-up delay-200 mt-6 max-w-xl text-lg leading-relaxed text-green-100">
                {t.home.heroDesc}
              </p>

              <div className="animate-fade-up delay-300 mt-8 flex flex-wrap gap-4">
                <Link
                  to="/services"
                  className="group inline-flex items-center gap-2 rounded-full bg-yellow-400 px-8 py-4 font-bold text-green-950 shadow-xl shadow-yellow-400/25 transition hover:bg-yellow-300"
                >
                  {t.home.ctaServices}
                  <svg className="h-5 w-5 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-full border-2 border-white/25 bg-white/10 px-8 py-4 font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
                >
                  {t.home.ctaQuote}
                </Link>
              </div>

              {/* Mini stats hero */}
              <div className="animate-fade-up delay-400 mt-10 grid max-w-md grid-cols-3 gap-4">
                {stats.slice(0, 3).map((s) => (
                  <div key={s.label} className="rounded-xl border border-white/10 bg-white/5 p-3 text-center backdrop-blur-sm">
                    <div className="text-2xl font-extrabold text-yellow-400">{s.value}</div>
                    <div className="mt-0.5 text-[11px] text-green-200">
                      {lang === "en" ? s.labelEn : s.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Visuel décoratif */}
            <div className="hidden lg:block">
              <div className="relative">
                <div className="animate-float overflow-hidden rounded-3xl shadow-2xl shadow-green-950/60 ring-1 ring-white/10">
                  <img
                    src="https://images.pexels.com/photos/11645008/pexels-photo-11645008.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"
                    alt="Techniciens installant des panneaux solaires"
                    className="h-[420px] w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-green-950/70 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur-md">
                    <div className="flex items-center gap-3">
                      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-yellow-400 text-xl">⚡</span>
                      <div>
                        <p className="text-sm font-bold text-white">{isEn ? "Clean & reliable energy" : "Énergie propre & fiable"}</p>
                        <p className="text-xs text-green-200">{isEn ? "Solar systems installed across Cameroon" : "Systèmes solaires installés dans tout le Cameroun"}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Badge flottant */}
                <div className="animate-float absolute -right-6 -top-6 rounded-2xl bg-white p-4 shadow-xl" style={{ animationDelay: "1.5s" }}>
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">☀️</span>
                    <div>
                      <p className="text-lg font-extrabold text-green-800">5+ ans</p>
                      <p className="text-xs text-gray-500">{t.home.years}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Vague décorative */}
        <svg viewBox="0 0 1440 70" fill="none" className="relative block w-full">
          <path d="M0 70V35C240 5 480 5 720 35C960 65 1200 65 1440 35V70H0Z" fill="white" />
        </svg>
      </section>

      {/* ===== STATS ===== */}
      <section className="bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {stats.map((s, i) => (
              <ScrollReveal key={s.label} delay={i * 100}>
                <div className="text-center">
                  <div className="bg-gradient-to-r from-green-700 to-emerald-600 bg-clip-text text-4xl font-extrabold text-transparent">
                    {s.value}
                  </div>
                  <div className="mt-1 text-sm font-medium text-gray-500">
                    {lang === "en" ? s.labelEn : s.label}
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== DOMAINES ===== */}
      <section className="bg-gray-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-green-700">
                {t.home.ourExpertise}
              </span>
              <h2 className="mt-2 text-3xl font-bold text-gray-900 sm:text-4xl">
                {t.home.domainsTitle}
              </h2>
            </div>
          </ScrollReveal>

          <div className="mt-14 space-y-10">
            {groups.map((g, i) => {
              const gDomains = getDomainsForGroup(g, lang);
              return (
                <ScrollReveal key={g.id} delay={i * 80}>
                  <div className="overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm">
                    {/* En-tête du groupe */}
                    <div className={`flex items-center gap-4 bg-gradient-to-r ${g.bg} px-6 py-5`}>
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/20 text-2xl backdrop-blur-sm">
                        {g.icon}
                      </span>
                      <div>
                        <h3 className="text-xl font-bold text-white">{g.title}</h3>
                        <p className="text-sm text-white/80">{g.tagline}</p>
                      </div>
                    </div>
                    {/* Domaines du groupe */}
                    <div className="grid gap-6 p-6 sm:grid-cols-2 lg:grid-cols-3">
                      {gDomains.map((d) => (
                        <Link
                          key={d.id}
                          to={d.path}
                          className="group flex h-full flex-col overflow-hidden rounded-2xl bg-gray-50 ring-1 ring-gray-100 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-lg hover:ring-green-200"
                        >
                          <div className={`relative h-32 w-full overflow-hidden ${d.image ? "" : `bg-gradient-to-br ${d.bg}`}`}>
                            {d.image && (
                              <img
                                src={d.image}
                                alt={d.title}
                                loading="lazy"
                                className="absolute inset-0 h-full w-full object-cover"
                              />
                            )}
                            <span className="absolute bottom-3 left-4 flex h-11 w-11 items-center justify-center rounded-xl bg-white/30 text-2xl shadow-md backdrop-blur-md transition-transform duration-300 group-hover:scale-110">
                              {d.icon}
                            </span>
                          </div>
                          <div className="flex flex-1 flex-col p-6">
                            <h4 className="font-bold text-gray-900 group-hover:text-green-700">{d.title}</h4>
                            <p className="mt-1.5 flex-1 text-xs leading-relaxed text-gray-500">
                              {d.subPages.map((sp) => sp.title).join(" · ")}
                            </p>
                            <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-green-700">
                              {isEn ? "Learn more" : "En savoir plus"}
                              <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                              </svg>
                            </span>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== SOLUTIONS ===== */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-green-700">
                {isEn ? "Our solutions" : "Nos solutions"}
              </span>
              <h2 className="mt-2 text-3xl font-bold text-gray-900 sm:text-4xl">
                {isEn
                  ? "Complete solutions for every need"
                  : "Des solutions complètes pour chaque besoin"}
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600">
                {isEn
                  ? "From solar kits for homes to large pumping stations and industrial installations, we tailor every project to your reality."
                  : "Du kit solaire pour maison aux grandes stations de pompage et installations industrielles, nous adaptons chaque projet à votre réalité."}
              </p>
            </div>
          </ScrollReveal>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: "🏠",
                title: isEn ? "Home solar kits" : "Kits solaires maison",
                desc: isEn
                  ? "Complete, ready-to-install kits for lighting, TV, fridge and appliances — even without grid."
                  : "Kits complets prêts à installer pour l'éclairage, la TV, le frigo et les appareils — même sans réseau.",
              },
              {
                icon: "🏢",
                title: isEn ? "Business & commercial" : "Entreprises & commerces",
                desc: isEn
                  ? "Hybrid systems that keep your business running through blackouts, cutting generator costs."
                  : "Systèmes hybrides qui maintiennent votre activité pendant les coupures, réduisant les coûts de groupe électrogène.",
              },
              {
                icon: "💧",
                title: isEn ? "Water & irrigation" : "Eau & irrigation",
                desc: isEn
                  ? "Solar pumping stations, boreholes and drip irrigation for year-round water access and farming."
                  : "Stations de pompage solaire, forages et irrigation goutte-à-goutte pour un accès à l'eau et une agriculture toute l'année.",
              },
              {
                icon: "💡",
                title: isEn ? "Public lighting" : "Éclairage public",
                desc: isEn
                  ? "Autonomous solar streetlights for roads, schools, hospitals and communities."
                  : "Lampadaires solaires autonomes pour les routes, écoles, hôpitaux et communautés.",
              },
              {
                icon: "🏭",
                title: isEn ? "Industrial sites" : "Sites industriels",
                desc: isEn
                  ? "High-power installations, mini-grids and backup systems for factories and production sites."
                  : "Installations haute puissance, mini-réseaux et systèmes de secours pour usines et sites de production.",
              },
              {
                icon: "📹",
                title: isEn ? "Security & monitoring" : "Sécurité & surveillance",
                desc: isEn
                  ? "Cameras, alarms and access control protecting your home and business 24/7."
                  : "Caméras, alarmes et contrôle d'accès protégeant votre maison et votre entreprise 24h/24.",
              },
            ].map((s, i) => (
              <ScrollReveal key={s.title} delay={(i % 3) * 80}>
                <div className="group flex h-full flex-col rounded-2xl border border-gray-100 bg-gray-50 p-6 transition-all duration-300 hover:-translate-y-1.5 hover:bg-white hover:shadow-xl hover:ring-1 hover:ring-green-200">
                  <span className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-3xl shadow-sm transition-transform group-hover:scale-110">
                    {s.icon}
                  </span>
                  <h3 className="font-bold text-gray-900">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-600">{s.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== POURQUOI NOUS ===== */}
      <section className="bg-gray-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <ScrollReveal>
              <div className="relative">
                <div className="overflow-hidden rounded-3xl shadow-xl">
                  <img
                    src="https://images.pexels.com/photos/14384695/pexels-photo-14384695.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"
                    alt="Technicien installant un panneau solaire"
                    className="h-[380px] w-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-5 left-6 flex items-center gap-3 rounded-2xl bg-green-700 px-5 py-4 text-white shadow-xl">
                  <span className="text-3xl">🛡️</span>
                  <div>
                    <p className="text-sm font-bold">{isEn ? "Guaranteed equipment" : "Équipements garantis"}</p>
                    <p className="text-xs text-green-200">{isEn ? "Panels 25y · Batteries 8-10y" : "Panneaux 25 ans · Batteries 8-10 ans"}</p>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={150}>
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-green-700">
                  {isEn ? "Why ASEE TECH?" : "Pourquoi ASEE TECH ?"}
                </span>
                <h2 className="mt-2 text-3xl font-bold text-gray-900 sm:text-4xl">
                  {isEn
                    ? "A local company, international standards"
                    : "Une entreprise locale, des standards internationaux"}
                </h2>
                <p className="mt-4 text-lg leading-relaxed text-gray-600">
                  {isEn
                    ? "Based in Yaounde, we operate throughout Cameroon. Our multidisciplinary team guarantees durable results that meet standards."
                    : "Basés à Yaoundé, nous intervenons dans tout le Cameroun. Notre équipe pluridisciplinaire garantit des résultats durables et conformes aux normes."}
                </p>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  {[
                    { icon: "📍", title: "Proximité", titleEn: "Proximity", desc: "Réactivité et accompagnement de A à Z", descEn: "Responsiveness and end-to-end support" },
                    { icon: "🎓", title: "Expertise", titleEn: "Expertise", desc: "Techniciens certifiés & formation continue", descEn: "Certified technicians & continuous training" },
                    { icon: "🛡️", title: "Garanties", titleEn: "Warranties", desc: "Équipements et travaux garantis", descEn: "Guaranteed equipment and work" },
                    { icon: "🤝", title: "Confiance", titleEn: "Trust", desc: "Plus de 100 clients satisfaits", descEn: "Over 100 satisfied clients" },
                  ].map((item) => (
                    <div key={item.title} className="flex items-start gap-3 rounded-xl bg-gray-50 p-4 ring-1 ring-gray-100">
                      <span className="text-2xl">{item.icon}</span>
                      <div>
                        <h3 className="font-bold text-gray-900">{isEn ? item.titleEn : item.title}</h3>
                        <p className="text-sm text-gray-500">{isEn ? item.descEn : item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ===== TÉMOIGNAGES ===== */}
      <section className="bg-gray-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-green-700">
                Ils nous font confiance
              </span>
              <h2 className="mt-2 text-3xl font-bold text-gray-900 sm:text-4xl">
                Ce que disent nos clients
              </h2>
            </div>
          </ScrollReveal>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              {
                quote: "Grâce à ASEE TECH, notre village a de l'eau toute l'année. L'installation fonctionne parfaitement depuis le premier jour.",
                quoteEn: "Thanks to ASEE TECH, our village has water all year round. The installation has worked perfectly since day one.",
                name: "Comité du village de Mbe",
                nameEn: "Mbe Village Committee",
                role: "Projet d'irrigation solaire — Adamaoua",
                roleEn: "Solar irrigation project — Adamaoua",
                stars: 5,
              },
              {
                quote: "Fini les délestages et les factures de groupe électrogène. Le système solaire hybride couvre tous nos besoins, jour et nuit.",
                quoteEn: "No more blackouts and generator bills. The hybrid solar system covers all our needs, day and night.",
                name: "Gérant d'immeuble",
                nameEn: "Building Manager",
                role: "Système solaire 22 kWc — Dschang",
                roleEn: "22 kWp solar system — Dschang",
                stars: 5,
              },
              {
                quote: "Équipe professionnelle et réactive. La vidéosurveillance de notre magasin nous a déjà dissuadé plusieurs tentatives d'effraction.",
                quoteEn: "Professional and responsive team. The video surveillance of our shop has already deterred several burglary attempts.",
                name: "Propriétaire de magasin",
                nameEn: "Shop Owner",
                role: "Vidéosurveillance 4K — Yaoundé",
                roleEn: "4K surveillance — Yaounde",
                stars: 5,
              },
            ].map((t, i) => (
              <ScrollReveal key={t.name} delay={i * 120}>
                <figure className="flex h-full flex-col rounded-3xl bg-white p-8 shadow-sm ring-1 ring-gray-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                  <div className="mb-4 text-yellow-400">
                    {"★".repeat(t.stars)}
                  </div>
                  <blockquote className="flex-1 text-gray-700">
                    "{isEn ? t.quoteEn : t.quote}"
                  </blockquote>
                  <figcaption className="mt-6 border-t border-gray-100 pt-4">
                    <p className="font-bold text-gray-900">{isEn ? t.nameEn : t.name}</p>
                    <p className="text-sm text-green-700">{isEn ? t.roleEn : t.role}</p>
                  </figcaption>
                </figure>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="relative overflow-hidden bg-gradient-to-br from-green-900 via-emerald-800 to-green-900 py-20">
        <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-yellow-400/10 blur-3xl" />
        <div className="absolute -bottom-20 -right-20 h-72 w-72 rounded-full bg-emerald-400/10 blur-3xl" />
        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <ScrollReveal>
            <h2 className="text-3xl font-bold text-white sm:text-4xl">
              {isEn ? "Have a project in Yaounde or elsewhere?" : "Vous avez un projet à Yaoundé ou ailleurs ?"}
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-green-100">
              {isEn
                ? "Contact us today for a free, personalized quote. Our team is ready to support you."
                : "Contactez-nous dès aujourd'hui pour un devis gratuit et personnalisé. Notre équipe est prête à vous accompagner."}
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link
                to="/contact"
                className="rounded-full bg-yellow-400 px-8 py-4 font-bold text-green-950 shadow-xl shadow-yellow-400/25 transition hover:bg-yellow-300"
              >
                {isEn ? "Contact us" : "Nous contacter"}
              </Link>
              <Link
                to="/boutique"
                className="rounded-full border-2 border-white/25 px-8 py-4 font-semibold text-white transition hover:bg-white/10"
              >
                {isEn ? "Visit our shop" : "Voir notre boutique"}
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ===== LOCALISATION ===== */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 md:grid-cols-2">
            <ScrollReveal>
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-green-700">
                  {isEn ? "Where to find us" : "Où nous trouver"}
                </span>
                <h2 className="mt-2 text-3xl font-bold text-gray-900">
                  {isEn ? "Based in the heart of Yaounde" : "Basés au cœur de Yaoundé"}
                </h2>
                <p className="mt-4 leading-relaxed text-gray-600">
                  {isEn
                    ? "We operate throughout the Mefou-et-Akono department and the Yaounde region, as well as across Cameroon (Adamaoua, West, Northwest, East...)."
                    : "Nous intervenons dans tout le département de la Mefou-et-Akono et la région de Yaoundé, ainsi que dans tout le Cameroun (Adamaoua, Ouest, Nord-Ouest, Est…)."}
                </p>
                <div className="mt-6 space-y-3">
                  {(isEn
                    ? ["Rapid response throughout the region", "Free quote, no obligation", "Warranty on all our work"]
                    : ["Intervention rapide dans toute la région", "Devis gratuit et sans engagement", "Garantie sur tous nos travaux"]
                  ).map((item) => (
                    <div key={item} className="flex items-center gap-3">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-green-100 text-green-700">
                        ✓
                      </span>
                      <span className="text-gray-700">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={150}>
              <div className="overflow-hidden rounded-2xl shadow-lg ring-1 ring-gray-100">
                <iframe
                  title={isEn ? "ASEE TECH location — Yaounde" : "Localisation ASEE TECH — Yaoundé"}
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.660427200643!2d11.470697!3d3.783333!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zM8KwNDcnMDAuMCJOIDExwrAyOCcxNC4wIkU!5e0!3m2!1sfr!2scm!4v1700000000000"
                  width="100%"
                  height="340"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ===== FAQ ===== */}
      <section className="bg-gray-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FaqAccordion
            title={t.home.faqTitle}
            subtitle={
              lang === "en"
                ? "Clear answers to your questions before trusting us with your project."
                : "Des réponses claires à vos questions avant de nous confier votre projet."
            }
            items={faqs}
          />
        </div>
      </section>
    </div>
  );
}
