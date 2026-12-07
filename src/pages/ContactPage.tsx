import { useState } from "react";
import SocialLinks from "../components/SocialLinks";
import { useLanguage } from "../context/LanguageContext";
import { CONTACTS } from "../data/contacts";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const { lang } = useLanguage();
  const isEn = lang === "en";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const c = {
    fr: {
      badge: "Parlons de votre projet",
      title: "Contactez-nous",
      subtitle:
        "Besoin d'un devis, d'une information ou d'une inscription à une formation ? Notre équipe vous répond dans les plus brefs délais.",
      sent: "Message envoyé !",
      sentDesc: "Merci de nous avoir contactés. Nous vous répondrons dans les plus brefs délais.",
      sendAnother: "Envoyer un autre message",
      formTitle: "Envoyez-nous un message",
      formDesc: "Remplissez ce formulaire et nous vous contacterons rapidement.",
      name: "Nom complet *",
      namePlaceholder: "Votre nom",
      phone: "Téléphone *",
      email: "Email",
      subject: "Sujet *",
      chooseSubject: "Sélectionnez un sujet",
      subjectQuote: "Demande de devis",
      subjectEquipment: "Achat d'équipement",
      subjectTraining: "Inscription formation",
      subjectService: "Demande de service",
      subjectOther: "Autre",
      message: "Message *",
      messagePlaceholder: "Décrivez votre projet ou votre demande...",
      send: "Envoyer le message",
      infoTitle: "Nos coordonnées",
      address: "Adresse",
      addressValue: "Yaoundé",
      addressDetail: "Région du Centre, Cameroun",
      phoneTitle: "Téléphone",
      hours: "Horaires",
      hoursValue: "Lun - Ven : 8h00 - 18h00",
      hoursValue2: "Sam : 9h00 - 15h00",
      follow: "Suivez-nous sur les réseaux",
      followDesc: "Restez informé de nos projets et actualités.",
      whatsapp: "WhatsApp",
      call: "Appeler maintenant",
    },
    en: {
      badge: "Let's talk about your project",
      title: "Contact us",
      subtitle:
        "Need a quote, information or training registration? Our team responds as quickly as possible.",
      sent: "Message sent!",
      sentDesc: "Thank you for contacting us. We will get back to you shortly.",
      sendAnother: "Send another message",
      formTitle: "Send us a message",
      formDesc: "Fill in this form and we will contact you shortly.",
      name: "Full name *",
      namePlaceholder: "Your name",
      phone: "Phone *",
      email: "Email",
      subject: "Subject *",
      chooseSubject: "Select a subject",
      subjectQuote: "Quote request",
      subjectEquipment: "Equipment purchase",
      subjectTraining: "Training registration",
      subjectService: "Service request",
      subjectOther: "Other",
      message: "Message *",
      messagePlaceholder: "Describe your project or request...",
      send: "Send message",
      infoTitle: "Our details",
      address: "Address",
      addressValue: "Yaounde",
      addressDetail: "Centre Region, Cameroon",
      phoneTitle: "Phone",
      hours: "Hours",
      hoursValue: "Mon - Fri: 8am - 6pm",
      hoursValue2: "Sat: 9am - 3pm",
      follow: "Follow us on social media",
      followDesc: "Stay informed about our projects and news.",
      whatsapp: "WhatsApp",
      call: "Call now",
    },
  }[lang];

  return (
    <div>
      {/* Header */}
      <section className="relative overflow-hidden bg-green-950 py-20">
        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-yellow-400/10 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-yellow-400">
            {c.badge}
          </span>
          <h1 className="mt-3 text-4xl font-bold text-white sm:text-5xl">{c.title}</h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-green-100">{c.subtitle}</p>
        </div>
      </section>

      {/* Contact form + info */}
      <section className="bg-gray-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2">
            {/* Form */}
            <div>
              {submitted ? (
                <div className="rounded-xl bg-green-50 p-12 text-center">
                  <svg className="mx-auto h-16 w-16 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <h3 className="mt-4 text-2xl font-bold text-green-800">{c.sent}</h3>
                  <p className="mt-2 text-green-700">{c.sentDesc}</p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-6 rounded-lg bg-green-700 px-6 py-3 font-semibold text-white transition hover:bg-green-600"
                  >
                    {c.sendAnother}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="rounded-xl bg-white p-8 shadow-sm">
                  <h2 className="text-2xl font-bold text-gray-900">{c.formTitle}</h2>
                  <p className="mt-2 text-gray-500">{c.formDesc}</p>

                  <div className="mt-8 grid gap-6 sm:grid-cols-2">
                    <div>
                      <label className="block text-sm font-medium text-gray-700">{c.name}</label>
                      <input
                        type="text"
                        required
                        className="mt-1 block w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 placeholder-gray-400 focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-200"
                        placeholder={c.namePlaceholder}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">{c.phone}</label>
                      <input
                        type="tel"
                        required
                        className="mt-1 block w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 placeholder-gray-400 focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-200"
                        placeholder="+237 6XX XXX XXX"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-sm font-medium text-gray-700">{c.email}</label>
                      <input
                        type="email"
                        className="mt-1 block w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 placeholder-gray-400 focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-200"
                        placeholder="exemple@email.com"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-sm font-medium text-gray-700">{c.subject}</label>
                      <select
                        required
                        className="mt-1 block w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-200"
                      >
                        <option value="">{c.chooseSubject}</option>
                        <option value="devis">{c.subjectQuote}</option>
                        <option value="equipement">{c.subjectEquipment}</option>
                        <option value="formation">{c.subjectTraining}</option>
                        <option value="service">{c.subjectService}</option>
                        <option value="autre">{c.subjectOther}</option>
                      </select>
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-sm font-medium text-gray-700">{c.message}</label>
                      <textarea
                        required
                        rows={5}
                        className="mt-1 block w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 placeholder-gray-400 focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-200"
                        placeholder={c.messagePlaceholder}
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="mt-6 w-full rounded-lg bg-green-700 py-3.5 font-semibold text-white transition hover:bg-green-600"
                  >
                    {c.send}
                  </button>
                </form>
              )}
            </div>

            {/* Info panel */}
            <div className="space-y-8">
              <div className="rounded-xl bg-white p-8 shadow-sm">
                <h2 className="text-2xl font-bold text-gray-900">{c.infoTitle}</h2>
                <div className="mt-6 space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-green-100">
                      <svg className="h-6 w-6 text-green-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{c.address}</h3>
                      <p className="mt-1 text-gray-600">{c.addressValue}</p>
                      <p className="text-gray-600">{c.addressDetail}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-green-100">
                      <svg className="h-6 w-6 text-green-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{c.phoneTitle}</h3>
                      <p className="mt-1 text-gray-600">{CONTACTS.phone1}</p>
                      <p className="text-gray-600">{CONTACTS.phone2}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-green-100">
                      <svg className="h-6 w-6 text-green-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{c.email}</h3>
                      <p className="mt-1 text-gray-600">{CONTACTS.email}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-green-100">
                      <svg className="h-6 w-6 text-green-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{c.hours}</h3>
                      <p className="mt-1 text-gray-600">{c.hoursValue}</p>
                      <p className="text-gray-600">{c.hoursValue2}</p>
                    </div>
                  </div>

                  {/* Réseaux sociaux */}
                  <div className="border-t border-gray-100 pt-6">
                    <h3 className="font-semibold text-gray-900">{c.follow}</h3>
                    <p className="mt-1 text-sm text-gray-500">{c.followDesc}</p>
                    <SocialLinks className="mt-4" />
                  </div>
                </div>
              </div>

              {/* Contact rapide */}
              <div className="grid gap-4 sm:grid-cols-2">
                <a
                  href={`${CONTACTS.whatsapp}?text=${encodeURIComponent("Bonjour ASEE TECH, j'aimerais avoir plus d'informations.")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-3 rounded-2xl bg-[#25D366] px-6 py-4 font-bold text-white shadow-lg transition hover:brightness-110"
                >
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  {c.whatsapp}
                </a>
                <a
                  href={`tel:${CONTACTS.phone1Raw}`}
                  className="flex items-center justify-center gap-3 rounded-2xl bg-green-700 px-6 py-4 font-bold text-white shadow-lg transition hover:bg-green-600"
                >
                  📞 {c.call}
                </a>
              </div>

              {/* Map */}
              <div className="overflow-hidden rounded-2xl shadow-sm ring-1 ring-gray-100">
                <iframe
                  title={isEn ? "ASEE TECH location — Yaounde" : "Localisation ASEE TECH — Yaoundé"}
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.660427200643!2d11.470697!3d3.783333!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zM8KwNDcnMDAuMCJOIDExwrAyOCcxNC4wIkU!5e0!3m2!1sfr!2scm!4v1700000000000"
                  width="100%"
                  height="260"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}


