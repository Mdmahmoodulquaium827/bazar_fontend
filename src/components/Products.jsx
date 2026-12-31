import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import ProductCard from "./ProductCard";
import ProductDetailModal from "./ProductDetailModal";
import { useLanguage } from "./context/LanguageContext";
import { formatCategory } from "../i18n/translations";
import { getProducts } from "../api/client";

const CATEGORY_GROUPS = {
  fashion: [
    "mens-shirts",
    "womens-dresses",
    "tops",
    "mens-shoes",
    "womens-shoes",
    "womens-bags",
    "mens-watches",
    "womens-watches",
  ],
};

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const category = searchParams.get("category") || "all";
  const { lang, t } = useLanguage();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [pageState, setPageState] = useState({ key: `${category}|`, page: 1 });
  const [selectedProduct, setSelectedProduct] = useState(null);

  const productsPerPage = 16;
  const filterKey = `${category}|${search.trim().toLowerCase()}`;
  const currentPage = pageState.key === filterKey ? pageState.page : 1;

  const setCurrentPage = (updater) => {
    setPageState((prev) => {
      const base = prev.key === filterKey ? prev.page : 1;
      const next = typeof updater === "function" ? updater(base) : updater;
      return { key: filterKey, page: next };
    });
  };

  const mountedRef = useRef(true);

  const loadProducts = useCallback(() => {
    getProducts({ published: true, limit: 100 })
      .then(({ products: items }) => {
        if (!mountedRef.current) return;
        setProducts(items || []);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching products:", error);
        if (mountedRef.current) setLoading(false);
      });
  }, []);

  useEffect(() => {
    mountedRef.current = true;

    const handleVisibility = () => {
      if (document.visibilityState === "visible") {
        loadProducts();
      }
    };

    loadProducts();
    window.addEventListener("focus", loadProducts);
    document.addEventListener("visibilitychange", handleVisibility);
    const pollTimer = setInterval(() => {
      if (document.visibilityState === "visible") {
        loadProducts();
      }
    }, 5000);

    return () => {
      mountedRef.current = false;
      window.removeEventListener("focus", loadProducts);
      document.removeEventListener("visibilitychange", handleVisibility);
      clearInterval(pollTimer);
    };
  }, [loadProducts]);

  const categories = useMemo(() => {
    const raw = [...new Set(products.map((item) => item.category))];
    return ["all", "fashion", ...raw];
  }, [products]);

  const filteredProducts = useMemo(() => {
    const term = search.trim().toLowerCase();
    return products.filter((item) => {
      let matchesCategory = category === "all";
      if (!matchesCategory) {
        const group = CATEGORY_GROUPS[category];
        matchesCategory = group
          ? group.includes(item.category)
          : item.category === category;
      }

      const matchesSearch =
        !term ||
        item.title.toLowerCase().includes(term) ||
        item.description?.toLowerCase().includes(term) ||
        item.category?.toLowerCase().includes(term);

      return matchesCategory && matchesSearch;
    });
  }, [products, category, search]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredProducts.length / productsPerPage)
  );
  const safePage = Math.min(currentPage, totalPages);
  const lastProductIndex = safePage * productsPerPage;
  const firstProductIndex = lastProductIndex - productsPerPage;
  const currentProducts = filteredProducts.slice(
    firstProductIndex,
    lastProductIndex
  );

  const handleCategoryChange = (nextCategory) => {
    setPageState({
      key: `${nextCategory}|${search.trim().toLowerCase()}`,
      page: 1,
    });
    if (nextCategory === "all") {
      setSearchParams({});
    } else {
      setSearchParams({ category: nextCategory });
    }
  };

  const resetFilters = () => {
    setSearch("");
    handleCategoryChange("all");
  };

  const countLabel =
    filteredProducts.length === 1
      ? t("common.productSingular")
      : t("common.productPlural");

  return (
    <div className="max-w-[1360px] mx-auto px-3 sm:px-6 pt-7 sm:pt-10 pb-8">
      {/* Header & Search Card */}
      <section className="bg-white border border-neutral-200/80 shadow-[0_4px_24px_rgba(15,23,42,0.04)] rounded-[28px] p-5 sm:p-8 mb-8">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-wider text-emerald-800 mb-2">
            {t("productsPage.eyebrow")}
          </p>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-neutral-950">
            {t("productsPage.title")}
          </h1>
          <p className="text-sm sm:text-base text-neutral-500 mt-2">
            {t("productsPage.subtitle")}
          </p>

          {/* Responsive Search Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setCurrentPage(1);
              loadProducts();
            }}
            className="mt-6 flex items-center gap-2 bg-[#F6F6F7] border border-neutral-200 rounded-2xl p-1.5 focus-within:border-neutral-400 focus-within:bg-white transition"
          >
            <svg
              className="w-4 h-4 text-neutral-400 ml-3 shrink-0"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              type="text"
              placeholder={t("productsPage.searchPlaceholder")}
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
              className="flex-1 min-w-0 bg-transparent outline-none text-sm text-neutral-900 placeholder:text-neutral-400 px-1 py-2"
            />
            {search && (
              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setCurrentPage(1);
                }}
                className="text-xs text-neutral-500 hover:text-neutral-900 px-2 py-1 cursor-pointer"
                aria-label={t("common.clear")}
              >
                {t("common.clear")}
              </button>
            )}
            <button
              type="submit"
              className="px-4 sm:px-5 py-2.5 rounded-xl bg-gradient-to-b from-neutral-800 to-neutral-950 hover:from-neutral-700 hover:to-neutral-900 text-white text-sm font-semibold transition shrink-0 cursor-pointer"
            >
              {t("common.search")}
            </button>
          </form>
        </div>

        {/* Category Filter Pills */}
        <div className="mt-7 pt-5 border-t border-neutral-100">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 sm:flex-wrap sm:justify-center">
            {categories.map((cat) => {
              const isActive = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => handleCategoryChange(cat)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap transition cursor-pointer shrink-0 ${
                    isActive
                      ? "bg-neutral-950 text-white shadow-xs"
                      : "bg-white border border-neutral-200 text-neutral-600 hover:border-neutral-400 hover:text-neutral-950"
                  }`}
                >
                  {formatCategory(cat, lang)}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Results Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-5 px-1">
        <h2 className="text-lg sm:text-xl font-bold text-neutral-950">
          {category === "all"
            ? t("productsPage.availableProducts")
            : formatCategory(category, lang)}
        </h2>
        <p className="text-xs sm:text-sm text-neutral-500 font-medium tabular-nums">
          {loading
            ? t("productsPage.loadingCatalog")
            : `${filteredProducts.length} ${countLabel}`}
        </p>
      </div>

      {/* Product Grid */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6">
          {Array.from({ length: 8 }).map((_, idx) => (
            <div
              key={idx}
              className="bg-white border border-neutral-200/80 rounded-[24px] p-4 animate-pulse"
            >
              <div className="aspect-[4/3] rounded-[18px] bg-neutral-200/70 mb-4" />
              <div className="h-4 bg-neutral-200 rounded w-2/3 mb-2" />
              <div className="h-3 bg-neutral-100 rounded w-full mb-4" />
              <div className="h-10 bg-neutral-200 rounded-xl w-full" />
            </div>
          ))}
        </div>
      ) : currentProducts.length === 0 ? (
        <div className="bg-white border border-neutral-200/80 rounded-[24px] p-10 sm:p-14 text-center">
          <h3 className="text-lg font-bold text-neutral-950">
            {t("productsPage.emptyTitle")}
          </h3>
          <p className="text-sm text-neutral-500 mt-1.5 max-w-md mx-auto">
            {t("productsPage.emptyDesc")}
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 px-5 py-2.5 rounded-xl bg-neutral-950 hover:bg-neutral-800 text-white text-sm font-semibold transition cursor-pointer"
          >
            {t("common.resetFilters")}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6">
          {currentProducts.map((item) => (
            <ProductCard
              key={item.id}
              product={item}
              onSelect={setSelectedProduct}
            />
          ))}
        </div>
      )}

      {/* Pagination */}
      {!loading && totalPages > 1 && (
        <div className="flex flex-wrap items-center justify-center gap-2 mt-10">
          <button
            type="button"
            disabled={safePage === 1}
            onClick={() => {
              setCurrentPage((p) => Math.max(1, p - 1));
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="px-3.5 py-2 rounded-xl border border-neutral-200 bg-white text-sm font-medium text-neutral-700 hover:bg-neutral-50 disabled:opacity-40 disabled:cursor-not-allowed transition cursor-pointer"
          >
            {t("common.prev")}
          </button>

          {Array.from({ length: totalPages }, (_, index) => {
            const pageNum = index + 1;
            return (
              <button
                key={pageNum}
                type="button"
                onClick={() => {
                  setCurrentPage(pageNum);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className={`w-10 h-10 rounded-xl text-sm font-semibold transition cursor-pointer tabular-nums ${
                  safePage === pageNum
                    ? "bg-neutral-950 text-white shadow-xs"
                    : "bg-white border border-neutral-200 text-neutral-700 hover:bg-neutral-100"
                }`}
              >
                {pageNum}
              </button>
            );
          })}

          <button
            type="button"
            disabled={safePage === totalPages}
            onClick={() => {
              setCurrentPage((p) => Math.min(totalPages, p + 1));
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="px-3.5 py-2 rounded-xl border border-neutral-200 bg-white text-sm font-medium text-neutral-700 hover:bg-neutral-50 disabled:opacity-40 disabled:cursor-not-allowed transition cursor-pointer"
          >
            {t("common.next")}
          </button>
        </div>
      )}

      {/* Product Detail Modal */}
      <ProductDetailModal
        key={selectedProduct?.id ?? "closed"}
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
}
