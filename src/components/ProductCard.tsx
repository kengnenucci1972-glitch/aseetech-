import { Link } from "react-router-dom";
import StarRating from "./StarRating";
import { ShopProduct, getCategory } from "../data/shop";
import { useLanguage } from "../context/LanguageContext";

export default function ProductCard({ product }: { product: ShopProduct }) {
  const { lang, t } = useLanguage();
  const isEn = lang === "en";
  const category = getCategory(product.category);

  return (
    <Link
      to={`/boutique/${product.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-gray-100 transition hover:-translate-y-1 hover:shadow-lg"
    >
      <div className="relative aspect-square overflow-hidden bg-gray-50">
        <img
          src={product.images[0]}
          alt={isEn ? product.nameEn : product.name}
          loading="lazy"
          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
        />
        {product.bestSeller && (
          <span className="absolute left-3 top-3 rounded-full bg-yellow-400 px-3 py-1 text-[11px] font-bold text-green-950 shadow">
            {isEn ? "Best seller" : "Meilleure vente"}
          </span>
        )}
        {category && (
          <span className="absolute right-3 top-3 rounded-full bg-green-950/80 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur">
            {isEn ? category.labelEn : category.label}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4">
        <StarRating rating={product.rating} />
        <h3 className="mt-2 line-clamp-2 text-sm font-bold text-gray-900 group-hover:text-green-700">
          {isEn ? product.nameEn : product.name}
        </h3>
        {product.specs[0] && (
          <p className="mt-0.5 truncate text-[11px] font-semibold text-gray-400">
            {isEn ? product.specs[0].labelEn : product.specs[0].label}:{" "}
            <span className="text-gray-500">{product.specs[0].value}</span>
          </p>
        )}

        <div className="mt-2 flex flex-wrap gap-1.5">
          {product.variants.slice(0, 3).map((v) => (
            <span
              key={v}
              className="rounded-full border border-gray-200 px-2 py-0.5 text-[11px] font-medium text-gray-600"
            >
              {v}
            </span>
          ))}
          {product.variants.length > 3 && (
            <span className="rounded-full border border-gray-200 px-2 py-0.5 text-[11px] font-medium text-gray-400">
              +{product.variants.length - 3}
            </span>
          )}
        </div>

        <div className="mt-auto pt-4">
          <p className="text-xs font-semibold text-green-700">{t.common.priceOnRequest}</p>
          <span className="mt-2 block w-full rounded-full bg-green-700 py-2.5 text-center text-sm font-bold text-white transition group-hover:bg-green-600">
            {t.common.details}
          </span>
        </div>
      </div>
    </Link>
  );
}
