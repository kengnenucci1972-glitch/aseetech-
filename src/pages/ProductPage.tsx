import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getProductBySlug, getCategory, getRelatedProducts } from "../data/shop";
import StarRating from "../components/StarRating";
import ProductCard from "../components/ProductCard";
import ScrollReveal from "../components/ScrollReveal";
import { useLanguage } from "../context/LanguageContext";
import { CONTACTS } from "../data/contacts";

export default function ProductPage() {
  const { slug } = useParams<{ slug: string }>();
  const { lang, t } = useLanguage();
  const isEn = lang === "en";
  const product = slug ? getProductBySlug(slug) : undefined;

  const [activeImage, setActiveImage] = useState(0);
  const [activeVariant, setActiveVariant] = useState<string | null>(null);

  useEffect(() => {
    setActiveImage(0);
    setActiveVariant(product?.variants[0] ?? null);
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [slug]);

  useEffect(() => {
    if (product) {
      const displayName = isEn ? product.nameEn : product.name;
      document.title = `${displayName} | ASEE TECH — African Solar Energy Engineering Technology`;
    }
  }, [product, isEn]);

  const copy = {
    fr: {
      badge: "Boutique",
      backToShop: "Retour à la boutique",
      variantsLabel: "Choisissez une variante",
      featuresLabel: "Caractéristiques techniques",
      priceNote: "Prix communiqué sur simple demande selon la variante choisie et la quantité.",
      orderWhatsapp: "Commander sur WhatsApp",
      requestQuote: "Demander un devis",
      call: "Appeler",
      delivery: "Livraison à Yaoundé : 24–72h · Expédition nationale · Installation sur demande",
      related: "Produits similaires",
      notFoundTitle: "Produit introuvable",
      notFoundDesc: "Ce produit n'existe pas ou n'est plus disponible dans notre boutique.",
      backHome: "Voir tous les produits",
      whatsappMsg: (name: string, variant: string | null) =>
        `Bonjour ASEE TECH, je suis intéressé(e) par : ${name}${
          variant ? ` (${variant})` : ""
        }. Pouvez-vous me communiquer le prix et la disponibilité ?`,
    },
    en: {
      badge: "Shop",
      backToShop: "Back to shop",
      variantsLabel: "Choose a variant",
      featuresLabel: "Technical specifications",
      priceNote: "Price provided on request based on the chosen variant and quantity.",
      orderWhatsapp: "Order on WhatsApp",
      requestQuote: "Request a quote",
      call: "Call",
      delivery: "Delivery in Yaounde: 24-72h · Nationwide shipping · Installation on request",
      related: "Related products",
      notFoundTitle: "Product not found",
      notFoundDesc: "This product does not exist or is no longer available in our shop.",
      backHome: "See all products",
      whatsappMsg: (name: string, variant: string | null) =>
        `Hello ASEE TECH, I'm interested in: ${name}${
          variant ? ` (${variant})` : ""
        }. Could you tell me the price and availability?`,
    },
  }[lang];

  if (!product) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-28 text-center sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900">{copy.notFoundTitle}</h1>
        <p className="mt-3 text-gray-500">{copy.notFoundDesc}</p>
        <Link
          to="/boutique"
          className="mt-8 inline-block rounded-full bg-green-700 px-8 py-3.5 font-bold text-white transition hover:bg-green-600"
        >
          {copy.backHome}
        </Link>
      </div>
    );
  }

  const category = getCategory(product.category);
  const related = getRelatedProducts(product);
  const name = isEn ? product.nameEn : product.name;
  const whatsappHref = `${CONTACTS.whatsapp}?text=${encodeURIComponent(
    copy.whatsappMsg(name, activeVariant)
  )}`;

  return (
    <div>
      {/* ===== BREADCRUMB ===== */}
      <section className="border-b border-gray-100 bg-white py-4">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-gray-500">
            <Link to="/boutique" className="hover:text-green-700">
              {copy.badge}
            </Link>
            {category && (
              <>
                <span>/</span>
                <span className="text-gray-500">
                  {isEn ? category.labelEn : category.label}
                </span>
              </>
            )}
            <span>/</span>
            <span className="text-gray-800">{name}</span>
          </nav>
        </div>
      </section>

      {/* ===== FICHE PRODUIT ===== */}
      <section className="bg-gray-50 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2">
            {/* Galerie */}
            <div>
              <div className="overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-gray-100">
                <img
                  src={product.images[activeImage]}
                  alt={name}
                  className="aspect-square w-full object-cover"
                />
              </div>
              {product.images.length > 1 && (
                <div className="mt-4 grid grid-cols-5 gap-3">
                  {product.images.map((src, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveImage(i)}
                      className={`overflow-hidden rounded-xl ring-2 transition ${
                        activeImage === i ? "ring-green-600" : "ring-transparent opacity-70 hover:opacity-100"
                      }`}
                    >
                      <img src={src} alt={`${name} ${i + 1}`} className="aspect-square w-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Infos */}
            <div>
              {product.bestSeller && (
                <span className="mb-3 inline-block rounded-full bg-yellow-400 px-3 py-1 text-[11px] font-bold text-green-950">
                  {isEn ? "Best seller" : "Meilleure vente"}
                </span>
              )}
              {category && (
                <p className="text-xs font-bold uppercase tracking-wider text-green-700">
                  {isEn ? category.labelEn : category.label}
                </p>
              )}
              <h1 className="mt-2 text-3xl font-bold text-gray-900 sm:text-4xl">{name}</h1>
              <div className="mt-3">
                <StarRating rating={product.rating} size="h-5 w-5" />
              </div>

              <p className="mt-5 leading-relaxed text-gray-600">
                {isEn ? product.descEn : product.desc}
              </p>

              {/* Variantes */}
              {product.variants.length > 0 && (
                <div className="mt-6">
                  <p className="mb-2 text-xs font-bold uppercase tracking-wider text-gray-400">
                    {copy.variantsLabel}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {product.variants.map((v) => (
                      <button
                        key={v}
                        onClick={() => setActiveVariant(v)}
                        className={`rounded-full border-2 px-4 py-2 text-sm font-semibold transition ${
                          activeVariant === v
                            ? "border-green-700 bg-green-700 text-white"
                            : "border-gray-200 text-gray-600 hover:border-green-300"
                        }`}
                      >
                        {v}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Prix */}
              <div className="mt-6 rounded-2xl bg-green-50 p-5">
                <p className="text-lg font-bold text-green-800">{t.common.priceOnRequest}</p>
                <p className="mt-1 text-sm text-green-700">{copy.priceNote}</p>
              </div>

              {/* Caractéristiques techniques */}
              {product.specs.length > 0 && (
                <div className="mt-6">
                  <p className="mb-3 text-xs font-bold uppercase tracking-wider text-gray-400">
                    {copy.featuresLabel}
                  </p>
                  <dl className="overflow-hidden rounded-2xl ring-1 ring-gray-100">
                    {product.specs.map((s, i) => (
                      <div
                        key={s.label}
                        className={`flex items-center justify-between gap-4 px-4 py-2.5 text-sm ${
                          i % 2 === 0 ? "bg-gray-50" : "bg-white"
                        }`}
                      >
                        <dt className="font-medium text-gray-500">
                          {isEn ? s.labelEn : s.label}
                        </dt>
                        <dd className="text-right font-semibold text-gray-900">{s.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}

              {/* CTAs */}
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 font-bold text-white shadow-lg transition hover:brightness-110"
                >
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  {copy.orderWhatsapp}
                </a>
                <Link
                  to="/contact"
                  className="rounded-full border-2 border-green-700 px-6 py-3.5 font-bold text-green-700 transition hover:bg-green-50"
                >
                  {copy.requestQuote}
                </Link>
                <a
                  href={`tel:${CONTACTS.phone1Raw}`}
                  className="rounded-full bg-gray-100 px-6 py-3.5 font-bold text-gray-700 transition hover:bg-gray-200"
                >
                  📞 {copy.call}
                </a>
              </div>
              <p className="mt-4 text-xs text-gray-400">{copy.delivery}</p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== PRODUITS SIMILAIRES ===== */}
      {related.length > 0 && (
        <section className="bg-white py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="mb-8 text-2xl font-bold text-gray-900">{copy.related}</h2>
            <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-4">
              {related.map((p, idx) => (
                <ScrollReveal key={p.slug} delay={idx * 60}>
                  <ProductCard product={p} />
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
