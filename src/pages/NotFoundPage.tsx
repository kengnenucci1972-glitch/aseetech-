import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";

export default function NotFoundPage() {
  const { lang } = useLanguage();
  const isEn = lang === "en";

  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-gray-50 px-4">
      <div className="text-center">
        <div className="mx-auto mb-6 flex h-32 w-32 items-center justify-center rounded-3xl bg-gradient-to-br from-green-700 to-emerald-600 text-6xl shadow-2xl">
          ☀️
        </div>
        <p className="text-7xl font-extrabold text-green-700">404</p>
        <h1 className="mt-4 text-3xl font-bold text-gray-900">
          {isEn ? "Page not found" : "Page introuvable"}
        </h1>
        <p className="mx-auto mt-3 max-w-md text-lg text-gray-600">
          {isEn
            ? "The page you are looking for doesn't exist or has been moved. Let's get you back on track!"
            : "La page que vous cherchez n'existe pas ou a été déplacée. Revenons sur le bon chemin !"}
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            to="/"
            className="rounded-full bg-green-700 px-8 py-4 font-bold text-white shadow-lg transition hover:bg-green-600"
          >
            {isEn ? "← Back to home" : "← Retour à l'accueil"}
          </Link>
          <Link
            to="/services"
            className="rounded-full border-2 border-green-700 px-8 py-4 font-semibold text-green-700 transition hover:bg-green-50"
          >
            {isEn ? "Our services" : "Nos services"}
          </Link>
        </div>
      </div>
    </div>
  );
}
