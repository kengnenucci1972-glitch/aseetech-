import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import HomePage from "./pages/HomePage";
import ServicesPage from "./pages/ServicesPage";
import ShopPage from "./pages/ShopPage";
import ProductPage from "./pages/ProductPage";
import TrainingPage from "./pages/TrainingPage";
import RealisationsPage from "./pages/RealisationsPage";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import BrochurePage from "./pages/BrochurePage";
import InscriptionPage from "./pages/InscriptionPage";
import NotFoundPage from "./pages/NotFoundPage";

// Pages services
import SolairePage from "./pages/services/SolairePage";
import InstallationSolairePage from "./pages/services/InstallationSolairePage";
import LampadairesPage from "./pages/services/LampadairesPage";
import PompesPage from "./pages/services/PompesPage";
import ElectricitePage from "./pages/services/ElectricitePage";
import {
  ElectriciteBatimentPage,
  ElectriciteIndustrielPage,
  ElectriciteDepannagePage,
} from "./pages/services/ElectriciteSousPages";
import GenieCivilPage from "./pages/services/GenieCivilPage";
import {
  ConstructionPage,
  RenovationPage,
  AmenagementPage,
} from "./pages/services/GenieCivilSousPages";
import FroidPage from "./pages/services/FroidPage";
import {
  FroidInstallationPage,
  FroidMaintenancePage,
  FroidDepannagePage,
} from "./pages/services/FroidSousPages";
import EauPage from "./pages/services/EauPage";
import {
  ForagePage,
  IrrigationPage,
  ReservoirsPage,
} from "./pages/services/EauSousPages";
import SecuritePage from "./pages/services/SecuritePage";
import {
  VideosurveillancePage,
  AlarmesPage,
  ControleAccesPage,
} from "./pages/services/SecuriteSousPages";
import DronePage from "./pages/services/DronePage";
import {
  CartographiePage,
  InspectionPage,
  SuiviChantierPage,
} from "./pages/services/DroneSousPages";

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/boutique" element={<ShopPage />} />
        <Route path="/boutique/:slug" element={<ProductPage />} />

        {/* Énergie Solaire */}
        <Route path="/services/solaire" element={<SolairePage />} />
        <Route path="/services/solaire/installation" element={<InstallationSolairePage />} />
        <Route path="/services/solaire/lampadaires" element={<LampadairesPage />} />
        <Route path="/services/solaire/pompes" element={<PompesPage />} />

        {/* Électricité */}
        <Route path="/services/electricite" element={<ElectricitePage />} />
        <Route path="/services/electricite/batiment" element={<ElectriciteBatimentPage />} />
        <Route path="/services/electricite/industriel" element={<ElectriciteIndustrielPage />} />
        <Route path="/services/electricite/depannage" element={<ElectriciteDepannagePage />} />

        {/* Génie Civil */}
        <Route path="/services/genie-civil" element={<GenieCivilPage />} />
        <Route path="/services/genie-civil/construction" element={<ConstructionPage />} />
        <Route path="/services/genie-civil/renovation" element={<RenovationPage />} />
        <Route path="/services/genie-civil/amenagement" element={<AmenagementPage />} />

        {/* Froid & Climatisation */}
        <Route path="/services/froid" element={<FroidPage />} />
        <Route path="/services/froid/installation" element={<FroidInstallationPage />} />
        <Route path="/services/froid/maintenance" element={<FroidMaintenancePage />} />
        <Route path="/services/froid/depannage" element={<FroidDepannagePage />} />

        {/* Sécurité */}
        <Route path="/services/securite" element={<SecuritePage />} />
        <Route path="/services/securite/videosurveillance" element={<VideosurveillancePage />} />
        <Route path="/services/securite/alarmes" element={<AlarmesPage />} />
        <Route path="/services/securite/acces" element={<ControleAccesPage />} />

        {/* Eau & Hydraulique */}
        <Route path="/services/eau" element={<EauPage />} />
        <Route path="/services/eau/forage" element={<ForagePage />} />
        <Route path="/services/eau/irrigation" element={<IrrigationPage />} />
        <Route path="/services/eau/reservoirs" element={<ReservoirsPage />} />

        {/* Géomatique par Drone */}
        <Route path="/services/drone" element={<DronePage />} />
        <Route path="/services/drone/cartographie" element={<CartographiePage />} />
        <Route path="/services/drone/inspection" element={<InspectionPage />} />
        <Route path="/services/drone/surveillance" element={<SuiviChantierPage />} />

        <Route path="/formation" element={<TrainingPage />} />
        <Route path="/realisations" element={<RealisationsPage />} />
        <Route path="/brochure" element={<BrochurePage />} />
        <Route path="/inscription" element={<InscriptionPage />} />
        <Route path="/a-propos" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Layout>
  );
}
