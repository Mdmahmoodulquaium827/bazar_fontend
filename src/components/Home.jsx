import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import ProductCard from "./ProductCard";
import ProductDetailModal from "./ProductDetailModal";
import { useLanguage } from "./context/LanguageContext";
import { formatCategory } from "../i18n/translations";
import { getProducts } from "../api/client";

// Hero banners
import hero1 from "../assets/image/Bazar_template.png";
import hero2 from "../assets/image/Bazar_template1.png";
import hero3 from "../assets/image/Bazar_template2.png";

// Category sidebar icons
import fashionIcon from "../assets/image/tshirt+pant.png";
import groceriesIcon from "../assets/image/Meet_fish_icon.ico";
import perfumeIcon from "../assets/image/perfume_icon.ico";
import furnitureIcon from "../assets/image/Furniture_icon.ico";
import beautyIcon from "../assets/image/beauty_item_icon.ico";
import foodIcon from "../assets/image/catdogfood_icon.ico";

// Service icons
import shipment from "../assets/image/shipment_track.png";
import support from "../assets/image/earphone_icon.ico";
import shopping from "../assets/image/shopping_carry.png";
import money from "../assets/image/Money.png";

// Top category images
import vegetables from "../assets/image/vegetables.png";
import perfume from "../assets/image/perfume1.png";
import food from "../assets/image/catdogfood.png";
import beauty from "../assets/image/beauty_items.png";
import furniture from "../assets/image/Funiture1.png";

// Trusted shopping visuals
import buy from "../assets/image/buy_image.png";
import delivery from "../assets/image/delivery_image.png";
import promotion from "../assets/image/promotion_image.png";
import checkIcon from "../assets/image/right_logo.ico";

const HERO_SLIDES = [
  {
    image: hero1,
    alt: "Bazar — Shop More, Save More across electronics, fashion, furniture, and fragrance",
    bg: "#0b331d",
  },
  {
    image: hero2,
    alt: "One Store. Unlimited Choices — fresh groceries, appliances, fashion, and fast delivery",
    bg: "#1a3817",
  },
  {
    image: hero3,
    alt: "Fresh vegetables, fruits, fish, meat, and daily essentials delivered to your door",
    bg: "#233b13",
  },
];

const SIDEBAR_CATEGORIES = [
  { key: "fashion", slug: "fashion", image: fashionIcon },
  { key: "groceries", slug: "groceries", image: groceriesIcon },
  { key: "perfume", slug: "fragrances", image: perfumeIcon },
  { key: "furniture", slug: "furniture", image: furnitureIcon },
  { key: "beauty", slug: "beauty", image: beautyIcon },
  { key: "food", slug: "groceries", image: foodIcon },
];

const SERVICE_ICONS = [shipment, support, shopping, money];

const TOP_CATEGORIES = [
  { key: "vegetables", slug: "groceries", image: vegetables },
  { key: "perfume", slug: "fragrances", image: perfume },
  { key: "food", slug: "groceries", image: food },
  { key: "beauty", slug: "beauty", image: beauty },
  { key: "furniture", slug: "furniture", image: furniture },
];

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const { lang, t } = useLanguage();

  const services = t("home.services");

  useEffect(() => {
    let active = true;

    const loadFeatured = () => {
      getProducts({ published: true, featured: true, limit: 8 })
        .then(async ({ products: featured }) => {
          if (!active) return;
          if (featured.length > 0) {
            setProducts(featured);
          } else {
            const fallback = await getProducts({ published: true, limit: 8 });
            if (active) setProducts(fallback.products);
          }
          if (active) setLoading(false);
        })
        .catch((error) => {
          console.error("Error fetching products:", error);
          if (active) setLoading(false);
        });
    };

    const handleVisibility = () => {
      if (document.visibilityState === "visible") {
        loadFeatured();
      }
    };

    loadFeatured();
    window.addEventListener("focus", loadFeatured);
    document.addEventListener("visibilitychange", handleVisibility);
    const pollTimer = setInterval(() => {
      if (document.visibilityState === "visible") {
        loadFeatured();
      }
    }, 5000);

    return () => {
      active = false;
      window.removeEventListener("focus", loadFeatured);
      document.removeEventListener("visibilitychange", handleVisibility);
      clearInterval(pollTimer);
    };
  }, []);

  return (
    <div className="w-full">
      {/* ================= HERO SECTION ================= */}
      <section className="max-w-[1360px] mx-auto px-3 sm:px-6 pt-5 sm:pt-7 pb-4">
        <div className="grid grid-cols-1 lg:grid-cols-[260px_minmax(0,1fr)] gap-4 lg:gap-5 items-stretch">
          {/* Category Sidebar */}
          <aside className="bg-white border border-neutral-200/80 shadow-[0_4px_24px_rgba(15,23,42,0.04)] rounded-[24px] p-2.5 sm:p-3 flex flex-col justify-center">
            <p className="hidden lg:block px-3 pt-1 pb-2 text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
              {t("home.shopByCategory")}
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-1 gap-1.5 sm:gap-2 lg:flex-1 lg:content-between">
              {SIDEBAR_CATEGORIES.map((category) => (
                <Link
                  key={category.key}
                  to={`/products?category=${category.slug}`}
                  className="group min-w-0 flex items-center justify-between gap-2.5 px-3 py-1.5 rounded-xl hover:bg-neutral-100/90 transition-colors duration-200"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-8 h-8 rounded-xl bg-neutral-100 group-hover:bg-white border border-transparent group-hover:border-neutral-200/80 flex items-center justify-center shrink-0 transition">
                      <img
                        src={category.image}
                        alt=""
                        className="w-6 h-6 object-contain"
                      />
                    </span>
                    <span className="text-sm sm:text-[15px] font-medium text-neutral-700 group-hover:text-neutral-950 truncate">
                      {formatCategory(category.key, lang)}
                    </span>
                  </div>
                  <svg
                    className="hidden lg:block w-4 h-4 text-neutral-300 group-hover:text-neutral-700 group-hover:translate-x-0.5 transition shrink-0"
                    viewBox="0 0 20 20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path
                      d="M7.5 5L12.5 10L7.5 15"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </Link>
              ))}
            </div>
          </aside>

          {/* Hero Banner Slider (Un-cropped & Color-matched) */}
          <div className="min-w-0 rounded-[24px] overflow-hidden border border-neutral-200/80 shadow-[0_10px_32px_rgba(15,23,42,0.08)] bg-[#0b331d]">
            <Swiper
              modules={[Navigation, Pagination, Autoplay]}
              navigation
              pagination={{ clickable: true }}
              autoplay={{ delay: 5000, disableOnInteraction: false }}
              loop
              className="hero-swiper w-full aspect-[16/8] sm:aspect-[16/7.2] lg:aspect-auto lg:h-[340px] xl:h-[365px]"
            >
              {HERO_SLIDES.map((slide, idx) => (
                <SwiperSlide
                  key={idx}
                  style={{ backgroundColor: slide.bg }}
                  className="w-full h-full"
                >
                  <Link
                    to="/products"
                    className="flex items-center justify-center w-full h-full"
                  >
                    <img
                      src={slide.image}
                      alt={slide.alt}
                      className="w-full h-full object-contain object-center"
                    />
                  </Link>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </section>

      {/* ================= SERVICES STRIP ================= */}
      <section className="max-w-[1360px] mx-auto px-3 sm:px-6 mt-5 sm:mt-7">
        <div className="bg-white border border-neutral-200/80 shadow-[0_4px_24px_rgba(15,23,42,0.04)] rounded-[24px] p-4 sm:p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {services.map((service, idx) => (
            <div key={service.title} className="flex items-center gap-3.5 min-w-0">
              <div className="w-12 h-12 rounded-2xl bg-neutral-100 border border-neutral-200/60 flex items-center justify-center shrink-0">
                <img
                  src={SERVICE_ICONS[idx]}
                  alt=""
                  className="w-7 h-7 object-contain"
                />
              </div>
              <div className="min-w-0">
                <h2 className="text-sm sm:text-[15px] font-bold text-neutral-950 truncate">
                  {service.title}
                </h2>
                <p className="text-xs sm:text-[13px] text-neutral-500 mt-0.5 leading-snug">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================= TOP CATEGORIES ================= */}
      <section className="max-w-[1360px] mx-auto px-3 sm:px-6 mt-12 sm:mt-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-emerald-800 mb-1">
              {t("home.collectionsEyebrow")}
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-950">
              {t("home.topCategoriesTitle")}
            </h2>
          </div>
          <Link
            to="/products"
            className="text-sm font-semibold text-neutral-700 hover:text-neutral-950 inline-flex items-center gap-1 transition"
          >
            {t("common.viewAllProducts")}
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-5">
          {TOP_CATEGORIES.map((category) => (
            <Link
              key={category.key}
              to={`/products?category=${category.slug}`}
              className="group bg-white border border-neutral-200/80 rounded-[22px] p-3.5 sm:p-4 shadow-[0_4px_20px_rgba(15,23,42,0.03)] hover:shadow-[0_12px_28px_rgba(15,23,42,0.08)] hover:-translate-y-0.5 transition-all duration-300 flex flex-col items-center text-center"
            >
              <div className="w-full aspect-square max-h-32 rounded-[16px] bg-gradient-to-b from-neutral-100 to-neutral-50 flex items-center justify-center p-3 mb-3 overflow-hidden">
                <img
                  src={category.image}
                  alt={formatCategory(category.key, lang)}
                  className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <p className="text-sm sm:text-[15px] font-bold text-neutral-900">
                {formatCategory(category.key, lang)}
              </p>
              <p className="text-xs text-neutral-500 mt-0.5">
                {t(`home.topCategoryCounts.${category.key}`)}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* ================= FEATURED PRODUCTS ================= */}
      <section className="max-w-[1360px] mx-auto px-3 sm:px-6 mt-14 sm:mt-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-emerald-800 mb-1">
              {t("home.handpickedEyebrow")}
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-950">
              {t("home.featuredProductsTitle")}
            </h2>
          </div>
          <Link
            to="/products"
            className="text-sm font-semibold text-neutral-700 hover:text-neutral-950 inline-flex items-center gap-1 transition"
          >
            {t("common.browseCatalog")}
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {loading
            ? Array.from({ length: 8 }).map((_, idx) => (
                <div
                  key={idx}
                  className="bg-white border border-neutral-200/80 rounded-[24px] p-4 animate-pulse"
                >
                  <div className="aspect-[4/3] rounded-[18px] bg-neutral-200/70 mb-4" />
                  <div className="h-4 bg-neutral-200 rounded w-2/3 mb-2" />
                  <div className="h-3 bg-neutral-100 rounded w-full mb-4" />
                  <div className="h-10 bg-neutral-200 rounded-xl w-full" />
                </div>
              ))
            : products.map((item) => (
                <ProductCard
                  key={item.id}
                  product={item}
                  onSelect={setSelectedProduct}
                />
              ))}
        </div>
      </section>

      {/* ================= TRUSTED SHOPPING SECTION ================= */}
      <section className="max-w-[1360px] mx-auto px-3 sm:px-6 mt-14 sm:mt-20">
        <div className="bg-white border border-neutral-200/80 shadow-[0_4px_24px_rgba(15,23,42,0.04)] rounded-[28px] p-5 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Image Collage */}
            <div className="grid grid-cols-[1.2fr_1fr] gap-3 sm:gap-4">
              <img
                src={buy}
                alt="Online shopping at Bazar"
                className="w-full h-60 sm:h-80 object-cover rounded-[20px]"
              />
              <div className="flex flex-col gap-3 sm:gap-4">
                <img
                  src={delivery}
                  alt="Fast delivery service"
                  className="w-full h-[114px] sm:h-[152px] object-cover rounded-[20px]"
                />
                <img
                  src={promotion}
                  alt="Exclusive Bazar offers"
                  className="w-full h-[114px] sm:h-[152px] object-cover rounded-[20px]"
                />
              </div>
            </div>

            {/* Content */}
            <div className="min-w-0">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200/60 mb-4">
                {t("home.trustedBadge")}
              </span>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-neutral-950 leading-tight mb-5">
                {t("home.trustedTitle")}
              </h2>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <span className="w-7 h-7 rounded-full bg-emerald-50 flex items-center justify-center shrink-0 mt-0.5">
                    <img src={checkIcon} alt="" className="w-4 h-4 object-contain" />
                  </span>
                  <div>
                    <p className="font-semibold text-neutral-900">
                      {t("home.trustedPoint1Title")}
                    </p>
                    <p className="text-sm text-neutral-500 mt-1 leading-relaxed">
                      {t("home.trustedPoint1Desc")}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="w-7 h-7 rounded-full bg-emerald-50 flex items-center justify-center shrink-0 mt-0.5">
                    <img src={checkIcon} alt="" className="w-4 h-4 object-contain" />
                  </span>
                  <div>
                    <p className="font-semibold text-neutral-900">
                      {t("home.trustedPoint2Title")}
                    </p>
                    <p className="text-sm text-neutral-500 mt-1 leading-relaxed">
                      {t("home.trustedPoint2Desc")}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  to="/products"
                  className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-gradient-to-b from-neutral-800 to-neutral-950 hover:from-neutral-700 hover:to-neutral-900 text-white text-sm font-semibold shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_2px_8px_rgba(0,0,0,0.18)] transition"
                >
                  {t("common.shopNow")}
                </Link>
                <Link
                  to="/about"
                  className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-white hover:bg-neutral-50 text-neutral-900 border border-neutral-200 text-sm font-semibold transition"
                >
                  {t("common.learnMore")}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Detail Modal */}
      <ProductDetailModal
        key={selectedProduct?.id ?? "closed"}
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
}
