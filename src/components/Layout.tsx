import { ReactNode } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import WhatsAppButton from "./WhatsAppButton";
import ScrollToTop from "./ScrollToTop";
import BackToTop from "./BackToTop";
import PageTitle from "./PageTitle";
import { LanguageProvider } from "../context/LanguageContext";

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <LanguageProvider>
      <div className="flex min-h-screen flex-col bg-white text-gray-900">
        <ScrollToTop />
        <PageTitle />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppButton />
        <BackToTop />
      </div>
    </LanguageProvider>
  );
}
