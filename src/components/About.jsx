import { Link } from "react-router-dom";
import { useLanguage } from "./context/LanguageContext";

export default function About() {
  const { t } = useLanguage();
  const values = t("about.values");
  const stats = t("about.stats");

  return (
    <div className="max-w-[1360px] mx-auto px-3 sm:px-6 pt-7 sm:pt-10 pb-8 space-y-6 sm:space-y-8">
      {/* Editorial Hero Card */}
      <section className="bg-white border border-neutral-200/80 shadow-[0_4px_24px_rgba(15,23,42,0.04)] rounded-[28px] px-6 sm:px-12 py-12 sm:py-16 text-center">
        <span className="inline-flex items-center px-3.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200/60 mb-4">
          {t("about.badge")}
        </span>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-neutral-950 max-w-2xl mx-auto leading-tight">
          {t("about.heroTitle")}
        </h1>
        <p className="max-w-2xl mx-auto text-sm sm:text-base text-neutral-500 mt-4 leading-relaxed">
          {t("about.heroDesc")}
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link
            to="/products"
            className="px-6 py-3 rounded-xl bg-gradient-to-b from-neutral-800 to-neutral-950 hover:from-neutral-700 hover:to-neutral-900 text-white text-sm font-semibold transition"
          >
            {t("about.exploreCatalog")}
          </Link>
          <Link
            to="/contact"
            className="px-6 py-3 rounded-xl border border-neutral-200 bg-white hover:bg-neutral-50 text-neutral-900 text-sm font-semibold transition"
          >
            {t("about.contactUs")}
          </Link>
        </div>
      </section>

      {/* Story & Values Grid */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-neutral-200/80 shadow-[0_4px_24px_rgba(15,23,42,0.04)] rounded-[24px] p-6 sm:p-9">
          <h2 className="text-2xl font-bold text-neutral-950 mb-4">
            {t("about.whoWeAre")}
          </h2>
          <p className="text-sm sm:text-base text-neutral-600 leading-relaxed mb-4">
            {t("about.whoWeAreP1")}
          </p>
          <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
            {t("about.whoWeAreP2")}
          </p>
        </div>

        <div className="bg-white border border-neutral-200/80 shadow-[0_4px_24px_rgba(15,23,42,0.04)] rounded-[24px] p-6 sm:p-9">
          <h2 className="text-2xl font-bold text-neutral-950 mb-5">
            {t("about.whyChoose")}
          </h2>
          <div className="space-y-4">
            {values.map((item) => (
              <div key={item.title} className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/60 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                  ✓
                </span>
                <div>
                  <h3 className="text-sm sm:text-base font-bold text-neutral-900">
                    {item.title}
                  </h3>
                  <p className="text-sm text-neutral-500 mt-0.5 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Row */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="bg-white border border-neutral-200/80 shadow-[0_4px_24px_rgba(15,23,42,0.04)] rounded-[24px] p-7 text-center"
          >
            <p className="text-3xl sm:text-4xl font-extrabold tracking-tight text-neutral-950 tabular-nums">
              {stat.value}
            </p>
            <p className="text-sm text-neutral-500 font-medium mt-1.5">
              {stat.label}
            </p>
          </div>
        ))}
      </section>
    </div>
  );
}
