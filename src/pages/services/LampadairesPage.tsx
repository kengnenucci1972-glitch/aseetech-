import { Link } from "react-router-dom";
import ServiceLayout from "../../components/ServiceLayout";
import { useLanguage } from "../../context/LanguageContext";
import { getDomain } from "../../data/services";

const domain = getDomain("solaire")!;
const sub = domain.subPages[1];

const gammes = [
  { titre: "30W - 40W", titreEn: "30W - 40W", usage: "Cours privées, entrées de maison, petites allées", usageEn: "Private courtyards, house entrances, small driveways", autonomie: "2 nuits", autonomieEn: "2 nights", icon: "🏡" },
  { titre: "60W - 80W", titreEn: "60W - 80W", usage: "Voies publiques, parkings, campements", usageEn: "Public roads, parking lots, camps", autonomie: "2-3 nuits", autonomieEn: "2-3 nights", icon: "🛣️" },
  { titre: "100W - 120W", titreEn: "100W - 120W", usage: "Grandes artères, carrefours, sites industriels", usageEn: "Main roads, crossroads, industrial sites", autonomie: "3 nuits", autonomieEn: "3 nights", icon: "🏭" },
  { titre: "Avec caméra", titreEn: "With camera", usage: "Sécurisation + éclairage : couvre un large périmètre", usageEn: "Security + lighting: covers a wide area", autonomie: "2 nuits", autonomieEn: "2 nights", icon: "📹" },
];

const typesIntegres = [
  {
    nom: "Lampadaire 1 en 1 (Tout-en-un)",
    nomEn: "1-in-1 Streetlight (All-in-one)",
    desc: "Tout est intégré dans une seule tête : panneau solaire, batterie, LED et capteur. Design compact et moderne, installation ultra-rapide (2 vis), aucun câble visible.",
    descEn: "Everything is integrated in one head: solar panel, battery, LED and sensor. Compact modern design, ultra-fast installation (2 screws), no visible wiring.",
    avantages: ["Installation en quelques minutes", "Design compact et discret", "Aucun câblage", "Parfait pour murs et poteaux"],
    avantagesEn: ["Installation in minutes", "Compact, discreet design", "No wiring", "Perfect for walls and poles"],
    ideal: "Cours de maisons, entrées, jardins",
    idealEn: "House courtyards, entrances, gardens",
    icon: "💡",
  },
  {
    nom: "Lampadaire 2 en 1 (Panneau séparé)",
    nomEn: "2-in-1 Streetlight (Separate panel)",
    desc: "La batterie et le LED sont dans la tête, mais le panneau solaire est séparé et monté au-dessus. Capte mieux le soleil, idéal quand la position est ombragée.",
    descEn: "Battery and LED are in the head, but the solar panel is separate and mounted above. Captures more sun, ideal when shaded.",
    avantages: ["Panneau orientable séparé", "Batterie dans la tête", "Meilleure autonomie", "Bon compromis"],
    avantagesEn: ["Separate adjustable panel", "Battery in the head", "Better autonomy", "Good compromise"],
    ideal: "Allées, parkings, voies privées",
    idealEn: "Driveways, parking lots, private roads",
    icon: "🔆",
  },
  {
    nom: "Lampadaire séparé classique",
    nomEn: "Classic split streetlight",
    desc: "Panneau solaire fixé au sommet du mât et batterie logée dans un coffret. Puissance élevée pour les grandes surfaces et voies publiques.",
    descEn: "Solar panel fixed at the top of the pole and battery housed in a cabinet. High power for large areas and public roads.",
    avantages: ["Puissance jusqu'à 120W+", "Batterie de grande capacité", "Mât renforcé", "Maintenance simple"],
    avantagesEn: ["Power up to 120W+", "Large capacity battery", "Reinforced pole", "Easy maintenance"],
    ideal: "Voies publiques, ronds-points, mairies",
    idealEn: "Public roads, roundabouts, town halls",
    icon: "🏗️",
  },
];

const caracteristiques = [
  "Panneau solaire monocristallin haute performance",
  "Batterie longue durée (lithium ou gel selon modèle)",
  "Détecteur de mouvement intelligent",
  "Commande crépusculaire automatique",
  "Mât en acier galvanisé anti-corrosion",
  "Résistant aux intempéries (IP65/IP67)",
  "Éclairage LED économe et puissant",
  "Installation sans tranchée ni raccordement",
];
const caracteristiquesEn = [
  "High-performance monocrystalline solar panel",
  "Long-life battery (lithium or gel depending on model)",
  "Smart motion detector",
  "Automatic dusk control",
  "Anti-corrosion galvanized steel pole",
  "Weather-resistant (IP65/IP67)",
  "Efficient, powerful LED lighting",
  "Installation without trenching or grid connection",
];

const usages = ["Mairies & collectivités", "Voies publiques", "Écoles & hôpitaux", "Cours de maisons", "Parkings", "Sites industriels", "Campements", "Églises & mosquées"];
const usagesEn = ["Town halls & communities", "Public roads", "Schools & hospitals", "House courtyards", "Parking lots", "Industrial sites", "Camps", "Churches & mosques"];

export default function LampadairesPage() {
  const { lang } = useLanguage();
  const isEn = lang === "en";
  const title = isEn ? sub.titleEn : sub.title;

  const page = {
    fr: {
      introTitle: "Éclairage public et privé autonome",
      introDesc:
        "Éclairez vos rues, cours et espaces extérieurs sans aucune facture d'électricité. Nos lampadaires solaires s'allument automatiquement à la tombée de la nuit.",
      gammes: "Nos gammes de lampadaires",
      typesTitle: "Quel type de lampadaire choisir ?",
      typesDesc: "Chaque modèle a ses avantages selon votre terrain et vos besoins. Voici les trois grandes familles que nous installons.",
      ideal: "Idéal",
      carac: "Caractéristiques techniques",
      usage: "Idéal pour",
      cta: "Demander un devis d'éclairage",
      autonomy: "Autonomie",
      tip: "Notre conseil",
      tipText:
        "pour une cour ou une entrée, le 1 en 1 est le plus rapide à installer. Pour une allée avec zones d'ombre, le 2 en 1 capte mieux le soleil. Pour une voie publique, le lampadaire séparé offre la puissance nécessaire.",
    },
    en: {
      introTitle: "Autonomous public and private lighting",
      introDesc:
        "Light up your streets, courtyards and outdoor spaces with no electricity bill. Our solar streetlights turn on automatically at dusk.",
      gammes: "Our streetlight range",
      typesTitle: "Which type of streetlight to choose?",
      typesDesc: "Each model has its advantages depending on your terrain and needs. Here are the three families we install.",
      ideal: "Ideal for",
      carac: "Technical features",
      usage: "Ideal for",
      cta: "Request a lighting quote",
      autonomy: "Autonomy",
      tip: "Our advice",
      tipText:
        "for a courtyard or entrance, the 1-in-1 is fastest to install. For a driveway with shaded areas, the 2-in-1 captures more sun. For a public road, the split streetlight offers the necessary power.",
    },
  }[lang];

  return (
    <ServiceLayout domain={domain} title={title}>
      <div className="mb-10 text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 to-orange-600 text-3xl shadow-lg">{sub.icon}</div>
        <h2 className="text-3xl font-bold text-gray-900">{page.introTitle}</h2>
        <p className="mx-auto mt-3 max-w-2xl text-gray-600">{page.introDesc}</p>
      </div>

      {/* Gammes */}
      <h3 className="mb-6 text-2xl font-bold text-gray-900">{page.gammes}</h3>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {gammes.map((g) => (
          <div key={g.titre} className="rounded-xl bg-white p-6 text-center shadow-sm transition hover:shadow-md">
            <div className="mx-auto mb-3 text-4xl">{g.icon}</div>
            <h4 className="text-lg font-bold text-amber-600">{isEn ? g.titreEn : g.titre}</h4>
            <p className="mt-2 text-sm text-gray-600">{isEn ? g.usageEn : g.usage}</p>
            <span className="mt-3 inline-block rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-700">
              {page.autonomy} : {isEn ? g.autonomieEn : g.autonomie}
            </span>
          </div>
        ))}
      </div>

      {/* Types intégrés */}
      <div className="mt-14">
        <h3 className="mb-2 text-2xl font-bold text-gray-900">{page.typesTitle}</h3>
        <p className="mb-6 max-w-3xl text-gray-600">{page.typesDesc}</p>
        <div className="grid gap-6 lg:grid-cols-3">
          {typesIntegres.map((t) => (
            <div key={t.nom} className="flex flex-col rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100 transition hover:-translate-y-1 hover:shadow-lg">
              <div className="mb-4 flex items-center gap-3">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-amber-50 text-3xl">{t.icon}</span>
                <h4 className="text-lg font-bold leading-tight text-gray-900">{isEn ? t.nomEn : t.nom}</h4>
              </div>
              <p className="text-sm leading-relaxed text-gray-600">{isEn ? t.descEn : t.desc}</p>
              <ul className="mt-4 flex-1 space-y-2">
                {(isEn ? t.avantagesEn : t.avantages).map((a) => (
                  <li key={a} className="flex items-start gap-2 text-sm text-gray-700">
                    <svg className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {a}
                  </li>
                ))}
              </ul>
              <span className="mt-4 rounded-full bg-green-50 px-3 py-1.5 text-center text-xs font-semibold text-green-700">
                🎯 {page.ideal} : {isEn ? t.idealEn : t.ideal}
              </span>
            </div>
          ))}
        </div>
        <div className="mt-6 rounded-xl bg-amber-50 p-5 text-sm text-amber-800">
          💡 <strong>{page.tip} :</strong> {page.tipText}
        </div>
      </div>

      {/* Caractéristiques */}
      <div className="mt-14">
        <h3 className="mb-6 text-2xl font-bold text-gray-900">{page.carac}</h3>
        <div className="grid gap-3 rounded-xl bg-white p-8 shadow-sm md:grid-cols-2">
          {(isEn ? caracteristiquesEn : caracteristiques).map((c) => (
            <div key={c} className="flex items-start gap-3">
              <svg className="mt-0.5 h-5 w-5 shrink-0 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span className="text-gray-700">{c}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Usage */}
      <div className="mt-14 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-700 p-10 text-center">
        <h3 className="text-2xl font-bold text-white">{page.usage}</h3>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          {(isEn ? usagesEn : usages).map((u) => (
            <span key={u} className="rounded-full bg-white/20 px-4 py-2 text-sm font-medium text-white backdrop-blur-sm">{u}</span>
          ))}
        </div>
        <Link to="/contact" className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 font-bold text-amber-700 shadow-lg transition hover:bg-amber-50">
          {page.cta}
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </Link>
      </div>
    </ServiceLayout>
  );
}
