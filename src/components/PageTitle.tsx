import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import { Lang } from "../i18n/translations";

const titles: Record<string, { fr: string; en: string }> = {
  "/": { fr: "Accueil", en: "Home" },
  "/services": { fr: "Nos Services", en: "Our Services" },
  "/services/solaire": { fr: "Énergie Solaire", en: "Solar Energy" },
  "/services/solaire/installation": { fr: "Installation Solaire", en: "Solar Installation" },
  "/services/solaire/lampadaires": { fr: "Lampadaires Solaires", en: "Solar Streetlights" },
  "/services/solaire/pompes": { fr: "Pompes Solaires", en: "Solar Pumps" },
  "/services/electricite": { fr: "Électricité Bâtiment & Industriel", en: "Building & Industrial Electricity" },
  "/services/electricite/batiment": { fr: "Électricité Bâtiment", en: "Building Electricity" },
  "/services/electricite/industriel": { fr: "Électricité Industrielle", en: "Industrial Electricity" },
  "/services/electricite/depannage": { fr: "Dépannage & Maintenance", en: "Troubleshooting & Maintenance" },
  "/services/genie-civil": { fr: "Génie Civil & Bâtiment", en: "Civil Engineering & Building" },
  "/services/genie-civil/construction": { fr: "Construction", en: "Construction" },
  "/services/genie-civil/renovation": { fr: "Rénovation", en: "Renovation" },
  "/services/genie-civil/amenagement": { fr: "Aménagement", en: "Fitting-out" },
  "/services/froid": { fr: "Froid & Climatisation", en: "Cooling & Air Conditioning" },
  "/services/froid/installation": { fr: "Installation de Climatiseurs", en: "AC Installation" },
  "/services/froid/maintenance": { fr: "Entretien & Maintenance", en: "Maintenance & Service" },
  "/services/froid/depannage": { fr: "Dépannage Frigorifique", en: "Cooling Repairs" },
  "/services/securite": { fr: "Caméras & Alarmes", en: "Cameras & Alarms" },
  "/services/securite/videosurveillance": { fr: "Vidéosurveillance", en: "Video Surveillance" },
  "/services/securite/alarmes": { fr: "Systèmes d'Alarme", en: "Alarm Systems" },
  "/services/securite/acces": { fr: "Contrôle d'Accès", en: "Access Control" },
  "/services/eau": { fr: "Eau & Hydraulique", en: "Water & Hydraulics" },
  "/services/eau/forage": { fr: "Forage & Adduction", en: "Drilling & Water Supply" },
  "/services/eau/irrigation": { fr: "Irrigation Agricole", en: "Agricultural Irrigation" },
  "/services/eau/reservoirs": { fr: "Réservoirs & Distribution", en: "Tanks & Distribution" },
  "/services/drone": { fr: "Géomatique par Drone", en: "Drone Geomatics" },
  "/services/drone/cartographie": { fr: "Cartographie Aérienne", en: "Aerial Mapping" },
  "/services/drone/inspection": { fr: "Inspection par Drone", en: "Drone Inspection" },
  "/services/drone/surveillance": { fr: "Suivi de Chantier", en: "Site Monitoring" },
  "/boutique": { fr: "Boutique", en: "Shop" },
  "/formation": { fr: "Formation", en: "Training" },
  "/realisations": { fr: "Nos Réalisations", en: "Our Projects" },
  "/brochure": { fr: "Brochure", en: "Brochure" },
  "/inscription": { fr: "Demande d'inscription", en: "Registration" },
  "/a-propos": { fr: "À propos", en: "About" },
  "/contact": { fr: "Contact", en: "Contact" },
};

export default function PageTitle() {
  const location = useLocation();
  const { lang } = useLanguage();

  useEffect(() => {
    const key = Object.keys(titles).find((k) => location.pathname.startsWith(k));
    const page = key ? titles[key][lang as Lang] : "";
    document.title = page
      ? `${page} | ASEE TECH — African Solar Energy Engineering Technology`
      : "ASEE TECH — African Solar Energy Engineering Technology";
  }, [location.pathname, lang]);

  return null;
}
