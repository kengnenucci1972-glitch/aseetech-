import { useLanguage } from "../context/LanguageContext";

export default function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const { lang, setLang } = useLanguage();

  const btn =
    "rounded-full px-3 py-1.5 text-sm font-bold transition border";

  return (
    <div className="flex items-center gap-1">
      <button
        onClick={() => setLang("fr")}
        className={`${btn} ${
          lang === "fr"
            ? "border-yellow-400 bg-yellow-400 text-green-950"
            : "border-white/30 text-white hover:bg-white/10"
        } ${compact ? "px-2.5 py-1 text-xs" : ""}`}
        aria-label="Français"
        title="Français"
      >
        🇫🇷 <span className={compact ? "hidden sm:inline" : ""}>FR</span>
      </button>
      <button
        onClick={() => setLang("en")}
        className={`${btn} ${
          lang === "en"
            ? "border-yellow-400 bg-yellow-400 text-green-950"
            : "border-white/30 text-white hover:bg-white/10"
        } ${compact ? "px-2.5 py-1 text-xs" : ""}`}
        aria-label="English"
        title="English"
      >
        🇬🇧 <span className={compact ? "hidden sm:inline" : ""}>EN</span>
      </button>
    </div>
  );
}
