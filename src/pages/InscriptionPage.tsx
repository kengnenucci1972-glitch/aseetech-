import { useState } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";

const formations = [
  "Installation Solaire Photovoltaïque (2 semaines)",
  "Électricité Bâtiment (4 semaines)",
  "Froid & Climatisation (3 semaines)",
  "Installation Caméras & Alarmes (1 semaine)",
];
const formationsEn = [
  "Photovoltaic Solar Installation (2 weeks)",
  "Building Electricity (4 weeks)",
  "Cooling & Air Conditioning (3 weeks)",
  "Cameras & Alarms Installation (1 week)",
];

const formules = [
  { id: "individuel", title: "Inscription individuelle", titleEn: "Individual registration", desc: "Vous vous formez pour votre compte personnel", descEn: "You train for your own account" },
  { id: "groupe", title: "Inscription en groupe", titleEn: "Group registration", desc: "Entreprise, ONG ou groupe d'amis (tarif dégressif)", descEn: "Company, NGO or group of friends (discounted rate)" },
  { id: "entreprise", title: "Formation d'entreprise", titleEn: "Company training", desc: "Formation sur mesure pour vos équipes", descEn: "Custom training for your teams" },
];

export default function InscriptionPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formule, setFormule] = useState("individuel");
  const { lang } = useLanguage();
  const isEn = lang === "en";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const page = {
    fr: {
      badge: "Centre de formation",
      title: "Demande d'inscription",
      subtitle: "Inscrivez-vous à nos formations présentielle et pratique. Les places sont limitées pour garantir la qualité de l'enseignement.",
      sent: "Demande envoyée avec succès !",
      sentDesc: "Merci pour votre inscription. Notre équipe vous contactera dans les plus brefs délais pour confirmer votre place et vous donner toutes les informations pratiques.",
      stepsTitle: "Prochaines étapes",
      steps: [
        "Nous vous appelons pour confirmer votre inscription",
        "Vous versez les frais de formation",
        "Vous recevez votre programme et le calendrier",
        "Vous rejoignez votre groupe le jour J !",
      ],
      another: "Faire une autre demande",
      seeTrainings: "Voir les formations",
      step1: "1. Choisissez votre formule",
      step2: "2. Formation souhaitée",
      step3: "3. Vos informations",
      dateBirth: "Date de naissance",
      whatsapp: "Téléphone (WhatsApp) *",
      city: "Ville / Quartier",
      cityPh: "Ex : Yaoundé, Douala, Bafoussam...",
      studies: "Niveau d'études / Parcours",
      studiesPh: "Sélectionnez",
      motivation: "Motivation (pourquoi cette formation ?)",
      motivationPh: "Décrivez brièvement votre motivation...",
      infoTitle: "Informations pratiques",
      info: [
        "Les formations ont lieu en présentiel à Yaoundé",
        "Une attestation de fin de formation est remise à chaque participant",
        "Le matériel nécessaire est fourni pendant la formation",
        "Paiement possible en plusieurs tranches",
      ],
      send: "Envoyer ma demande d'inscription",
      consent: "En envoyant ce formulaire, vous acceptez d'être contacté par notre équipe.",
    },
    en: {
      badge: "Training center",
      title: "Registration request",
      subtitle: "Register for our classroom and practical training. Places are limited to guarantee teaching quality.",
      sent: "Request sent successfully!",
      sentDesc: "Thank you for registering. Our team will contact you shortly to confirm your place and give you all the practical information.",
      stepsTitle: "Next steps",
      steps: [
        "We call you to confirm your registration",
        "You pay the training fees",
        "You receive your program and schedule",
        "You join your group on the day!",
      ],
      another: "Make another request",
      seeTrainings: "See trainings",
      step1: "1. Choose your package",
      step2: "2. Desired training",
      step3: "3. Your information",
      dateBirth: "Date of birth",
      whatsapp: "Phone (WhatsApp) *",
      city: "City / District",
      cityPh: "E.g. Yaounde, Douala, Bafoussam...",
      studies: "Education level / Background",
      studiesPh: "Select",
      motivation: "Motivation (why this training?)",
      motivationPh: "Briefly describe your motivation...",
      infoTitle: "Practical information",
      info: [
        "Training takes place in person in Yaounde",
        "A training certificate is given to each participant",
        "Necessary equipment is provided during training",
        "Payment possible in several installments",
      ],
      send: "Send my registration request",
      consent: "By sending this form, you agree to be contacted by our team.",
    },
  }[lang];

  return (
    <div>
      {/* Header */}
      <section className="relative overflow-hidden bg-green-950 py-16">
        <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-yellow-400/10 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-yellow-400">
            {page.badge}
          </span>
          <h1 className="mt-3 text-4xl font-bold text-white sm:text-5xl">
            {page.title}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-green-100">{page.subtitle}</p>
        </div>
      </section>

      {submitted ? (
        /* ===== Confirmation ===== */
        <section className="bg-gray-50 py-20">
          <div className="mx-auto max-w-2xl px-4 text-center sm:px-6 lg:px-8">
            <div className="rounded-2xl bg-white p-12 shadow-sm">
              <svg className="mx-auto h-20 w-20 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <h2 className="mt-4 text-2xl font-bold text-gray-900">{page.sent}</h2>
              <p className="mt-3 text-gray-600">{page.sentDesc}</p>
              <div className="mt-6 rounded-xl bg-green-50 p-5 text-left">
                <h3 className="font-bold text-green-800">{page.stepsTitle}</h3>
                <ul className="mt-2 space-y-2 text-sm text-green-700">
                  {page.steps.map((s, i) => (
                    <li key={s}>{i + 1}. {s}</li>
                  ))}
                </ul>
              </div>
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <button
                  onClick={() => setSubmitted(false)}
                  className="rounded-lg border-2 border-green-700 px-6 py-3 font-semibold text-green-700 transition hover:bg-green-50"
                >
                  {page.another}
                </button>
                <Link
                  to="/formation"
                  className="rounded-lg bg-green-700 px-6 py-3 font-semibold text-white transition hover:bg-green-600"
                >
                  {page.seeTrainings}
                </Link>
              </div>
            </div>
          </div>
        </section>
      ) : (
        /* ===== Formulaire ===== */
        <section className="bg-gray-50 py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <form onSubmit={handleSubmit} className="rounded-2xl bg-white p-8 shadow-sm sm:p-10">
              {/* Choix de la formule */}
              <h2 className="text-xl font-bold text-gray-900">{page.step1}</h2>
              <div className="mt-4 grid gap-4 md:grid-cols-3">
                {formules.map((f) => (
                  <button
                    type="button"
                    key={f.id}
                    onClick={() => setFormule(f.id)}
                    className={`rounded-xl border-2 p-5 text-left transition ${
                      formule === f.id
                        ? "border-green-600 bg-green-50"
                        : "border-gray-200 hover:border-green-300"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className={`flex h-5 w-5 items-center justify-center rounded-full border-2 ${
                          formule === f.id ? "border-green-600" : "border-gray-300"
                        }`}
                      >
                        {formule === f.id && <span className="h-2.5 w-2.5 rounded-full bg-green-600" />}
                      </span>
                      <h3 className="font-bold text-gray-900">{isEn ? f.titleEn : f.title}</h3>
                    </div>
                    <p className="mt-2 text-sm text-gray-500">{isEn ? f.descEn : f.desc}</p>
                  </button>
                ))}
              </div>

              {/* Choix de la formation */}
              <h2 className="mt-8 text-xl font-bold text-gray-900">{page.step2}</h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {(isEn ? formationsEn : formations).map((f) => (
                  <label
                    key={f}
                    className="flex cursor-pointer items-center gap-3 rounded-xl border border-gray-200 p-4 transition hover:border-green-300"
                  >
                    <input type="radio" name="formation" required className="h-4 w-4 accent-green-700" />
                    <span className="text-sm font-medium text-gray-700">{f}</span>
                  </label>
                ))}
              </div>

              {/* Coordonnées */}
              <h2 className="mt-8 text-xl font-bold text-gray-900">{page.step3}</h2>
              <div className="mt-4 grid gap-6 sm:grid-cols-2">
                <div>
                  <label className="block text-sm font-medium text-gray-700">{isEn ? "Full name *" : "Nom complet *"}</label>
                  <input
                    type="text"
                    required
                    className="mt-1 block w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 placeholder-gray-400 focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-200"
                    placeholder={isEn ? "Your first and last name" : "Votre nom et prénom"}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">{page.dateBirth}</label>
                  <input
                    type="date"
                    className="mt-1 block w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-200"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">{page.whatsapp}</label>
                  <input
                    type="tel"
                    required
                    className="mt-1 block w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 placeholder-gray-400 focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-200"
                    placeholder="+237 6XX XXX XXX"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Email</label>
                  <input
                    type="email"
                    className="mt-1 block w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 placeholder-gray-400 focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-200"
                    placeholder="exemple@email.com"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-gray-700">{page.city}</label>
                  <input
                    type="text"
                    className="mt-1 block w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 placeholder-gray-400 focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-200"
                    placeholder={page.cityPh}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-gray-700">{page.studies}</label>
                  <select className="mt-1 block w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-200">
                    <option value="">{page.studiesPh}</option>
                    <option value="aucun">{isEn ? "No diploma" : "Aucun diplôme"}</option>
                    <option value="cep">CEP</option>
                    <option value="bepc">BEPC</option>
                    <option value="probatoire">{isEn ? "Probatoire (O-level)" : "Probatoire"}</option>
                    <option value="bac">{isEn ? "Baccalauréat (A-level)" : "Baccalauréat"}</option>
                    <option value="licence">{isEn ? "Bachelor / HND" : "Licence / BTS"}</option>
                    <option value="master">{isEn ? "Master & above" : "Master et plus"}</option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-gray-700">{page.motivation}</label>
                  <textarea
                    rows={4}
                    className="mt-1 block w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 placeholder-gray-400 focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-200"
                    placeholder={page.motivationPh}
                  />
                </div>
              </div>

              {/* Conditions */}
              <div className="mt-6 rounded-xl bg-gray-50 p-5">
                <h3 className="font-bold text-gray-900">📋 {page.infoTitle}</h3>
                <ul className="mt-2 space-y-1.5 text-sm text-gray-600">
                  {page.info.map((i) => (
                    <li key={i}>• {i}</li>
                  ))}
                </ul>
              </div>

              <button
                type="submit"
                className="mt-8 w-full rounded-lg bg-green-700 py-4 text-lg font-bold text-white transition hover:bg-green-600"
              >
                {page.send}
              </button>
              <p className="mt-3 text-center text-sm text-gray-400">{page.consent}</p>
            </form>
          </div>
        </section>
      )}
    </div>
  );
}
