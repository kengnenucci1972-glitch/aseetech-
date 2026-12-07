import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { CATEGORIES, PRODUCTS } from "../data/shop";
import ProductCard from "../components/ProductCard";
import ScrollReveal from "../components/ScrollReveal";
import { useLanguage } from "../context/LanguageContext";
import { CONTACTS } from "../data/contacts";

const PER_PAGE = 12;

export default function ShopPage() {
  const { lang } = useLanguage();
  const isEn = lang === "en";
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const page_ = {
    fr: {
      badge: "Boutique en ligne",
      title: "La Boutique ASEE TECH",
      subtitle:
        "Panneaux solaires, batteries, onduleurs, lampadaires, pompes, climatiseurs, sécurité et accessoires de qualité professionnelle. Prix et disponibilité sur demande.",
      searchPlaceholder: "Rechercher un produit...",
      all: "Tous les produits",
      showing: "Affichage",
      of: "sur",
      products: "produits",
      noResults: "Aucun produit ne correspond à votre recherche.",
      resetFilters: "Réinitialiser les filtres",
      previous: "Précédent",
      next: "Suivant",
      page: "Page",
      ctaTitle: "Vous cherchez un produit spécifique ?",
      ctaDesc:
        "Contactez-nous pour connaître nos prix, la disponibilité et les options de livraison à Yaoundé et dans tout le Cameroun.",
      requestQuote: "Demander un devis",
      call: "Appeler maintenant",
      delivery: "Livraison à Yaoundé : 24–72h · Expédition nationale · Installation sur demande",
    },
    en: {
      badge: "Online store",
      title: "The ASEE TECH Shop",
      subtitle:
        "Solar panels, batteries, inverters, streetlights, pumps, air conditioners, security and professional-grade accessories. Prices and availability on request.",
      searchPlaceholder: "Search for a product...",
      all: "All products",
      showing: "Showing",
      of: "of",
      products: "products",
      noResults: "No product matches your search.",
      resetFilters: "Reset filters",
      previous: "Previous",
      next: "Next",
      page: "Page",
      ctaTitle: "Looking for a specific product?",
      ctaDesc:
        "Contact us for prices, availability and delivery options in Yaounde and across Cameroon.",
      requestQuote: "Request a quote",
      call: "Call now",
      delivery: "Delivery in Yaounde: 24-72h · Nationwide shipping · Installation on request",
    },
  }[lang];

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      const matchesCategory = activeCategory === "all" || p.category === activeCategory;
      const name = (isEn ? p.nameEn : p.name).toLowerCase();
      const matchesSearch = !q || name.includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, search, isEn]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const currentPage = Math.min(page, totalPages);
  const paginated = filtered.slice((currentPage - 1) * PER_PAGE, currentPage * PER_PAGE);

  const handleCategory = (id: string) => {
    setActiveCategory(id);
    setPage(1);
  };

  const handleSearch = (value: string) => {
    setSearch(value);
    setPage(1);
  };

  return (
    <div>
      {/* ===== HEADER ===== */}
      <section className="relative overflow-hidden bg-green-950">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/shop/kits/kit-10kva-18panneaux.jpg"
            alt={isEn ? "ASEE TECH shop" : "Boutique ASEE TECH"}
            className="h-full w-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-green-950 via-green-950/85 to-green-900/40" />
          <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-yellow-400/10 blur-3xl" />
        </div>
        <div className="relative z-10 mx-auto max-w-7xl px-4 py-20 text-center sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-yellow-400">
            {page_.badge}
          </span>
          <h1 className="mt-3 text-4xl font-bold text-white sm:text-5xl">{page_.title}</h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-green-100">{page_.subtitle}</p>
        </div>
      </section>

      {/* ===== FILTRES + RECHERCHE ===== */}
      <section className="sticky top-20 z-30 border-b border-gray-100 bg-white/95 py-4 backdrop-blur">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            {/* Pills catégories */}
            <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 md:mx-0 md:flex-wrap md:px-0 md:pb-0">
              <button
                onClick={() => handleCategory("all")}
                className={`shrink-0 rounded-full px-4 py-2 text-xs font-bold transition ${
                  activeCategory === "all"
                    ? "bg-green-700 text-white"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {page_.all}
              </button>
              {CATEGORIES.map((c) => (
                <button
                  key={c.id}
                  onClick={() => handleCategory(c.id)}
                  className={`shrink-0 rounded-full px-4 py-2 text-xs font-bold transition ${
                    activeCategory === c.id
                      ? "bg-green-700 text-white"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  {c.icon} {isEn ? c.labelEn : c.label}
                </button>
              ))}
            </div>

            {/* Recherche */}
            <div className="relative shrink-0 md:w-64">
              <svg
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M17 10a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                value={search}
                onChange={(e) => handleSearch(e.target.value)}
                placeholder={page_.searchPlaceholder}
                className="w-full rounded-full border border-gray-200 py-2 pl-9 pr-4 text-sm text-gray-800 placeholder-gray-400 focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-100"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ===== GRILLE PRODUITS ===== */}
      <section className="bg-gray-50 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="mb-6 text-sm text-gray-500">
            {page_.showing}{" "}
            <span className="font-semibold text-gray-700">
              {filtered.length === 0 ? 0 : (currentPage - 1) * PER_PAGE + 1}–
              {Math.min(currentPage * PER_PAGE, filtered.length)}
            </span>{" "}
            {page_.of} <span className="font-semibold text-gray-700">{filtered.length}</span>{" "}
            {page_.products}
          </p>

          {paginated.length === 0 ? (
            <div className="rounded-2xl bg-white py-20 text-center shadow-sm ring-1 ring-gray-100">
              <p className="text-gray-500">{page_.noResults}</p>
              <button
                onClick={() => {
                  handleCategory("all");
                  handleSearch("");
                }}
                className="mt-4 rounded-full bg-green-700 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-green-600"
              >
                {page_.resetFilters}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
              {paginated.map((product, idx) => (
                <ScrollReveal key={product.slug} delay={(idx % 4) * 60}>
                  <ProductCard product={product} />
                </ScrollReveal>
              ))}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="mt-12 flex items-center justify-center gap-2">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="rounded-full border border-gray-200 px-4 py-2 text-sm font-semibold text-gray-600 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
              >
                {page_.previous}
              </button>
              {Array.from({ length: totalPages }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => setPage(i + 1)}
                  className={`h-9 w-9 rounded-full text-sm font-bold transition ${
                    currentPage === i + 1
                      ? "bg-green-700 text-white"
                      : "text-gray-600 hover:bg-gray-100"
                  }`}
                >
                  {i + 1}
                </button>
              ))}
              <button
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="rounded-full border border-gray-200 px-4 py-2 text-sm font-semibold text-gray-600 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
              >
                {page_.next}
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900">{page_.ctaTitle}</h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-gray-600">{page_.ctaDesc}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/contact"
              className="rounded-full bg-green-700 px-8 py-4 font-bold text-white shadow-lg transition hover:bg-green-600"
            >
              {page_.requestQuote}
            </Link>
            <a
              href={`tel:${CONTACTS.phone1Raw}`}
              className="rounded-full border-2 border-green-700 px-8 py-4 font-semibold text-green-700 transition hover:bg-green-50"
            >
              📞 {page_.call}
            </a>
          </div>
          <p className="mt-4 text-sm text-gray-400">{page_.delivery}</p>
        </div>
      </section>
    </div>
  );
}
