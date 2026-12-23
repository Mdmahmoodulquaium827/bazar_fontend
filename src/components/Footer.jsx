import { Link } from "react-router-dom";
import { useLanguage } from "./context/LanguageContext";
import logo from "../assets/image/logo.ico";

export default function Footer() {
  const { t } = useLanguage();

  const footerColumns = [
    {
      title: t("footer.shop"),
      links: [
        { label: t("footer.links.allProducts"), to: "/products" },
        { label: t("footer.links.fashion"), to: "/products?category=fashion" },
        { label: t("footer.links.groceries"), to: "/products?category=groceries" },
        { label: t("footer.links.furniture"), to: "/products?category=furniture" },
      ],
    },
    {
      title: t("footer.resources"),
      links: [
        { label: t("footer.links.shoppingCart"), to: "/cards" },
        { label: t("footer.links.trackOrder"), to: "/dashboard/orders" },
        { label: t("footer.links.dashboard"), to: "/dashboard" },
        { label: t("footer.links.support"), to: "/contact" },
      ],
    },
    {
      title: t("footer.company"),
      links: [
        { label: t("footer.links.about"), to: "/about" },
        { label: t("footer.links.contact"), to: "/contact" },
        { label: t("footer.links.returnPolicy"), to: "/about" },
        { label: t("footer.links.refundPolicy"), to: "/about" },
      ],
    },
  ];

  return (
    <div className="w-full px-3 sm:px-6 pt-12 sm:pt-16 pb-8">
      <footer className="max-w-[1360px] mx-auto bg-white border border-neutral-200/80 shadow-[0_4px_24px_rgba(15,23,42,0.04)] rounded-[28px] px-6 sm:px-10 lg:px-14 pt-10 sm:pt-12 pb-7">
        {/* Main Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_2fr] gap-10 lg:gap-14 pb-10">
          {/* Brand Column */}
          <div>
            <Link to="/" className="inline-flex items-center gap-2.5 group">
              <img
                src={logo}
                alt="Bazar Logo"
                className="w-9 h-9 object-contain rounded-xl transition-transform duration-200 group-hover:scale-105"
              />
              <span className="text-xl font-extrabold tracking-tight text-neutral-950">
                {t("common.brand")}
              </span>
            </Link>

            <p className="text-sm text-neutral-500 leading-relaxed mt-4 max-w-sm">
              {t("footer.tagline")}
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-4 mt-6 text-neutral-800">
              <a
                href="https://x.com"
                target="_blank"
                rel="noreferrer"
                aria-label="X"
                className="hover:text-neutral-500 transition"
              >
                <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="hover:text-neutral-500 transition"
              >
                <svg
                  className="w-[18px] h-[18px]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="hover:text-neutral-500 transition"
              >
                <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>
              <a
                href="https://github.com/Mdmahmoodulquaium827"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="hover:text-neutral-500 transition"
              >
                <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Link Columns */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8">
            {footerColumns.map((column) => (
              <div key={column.title}>
                <h3 className="text-sm font-semibold text-neutral-950 mb-4">
                  {column.title}
                </h3>
                <ul className="space-y-2.5">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        to={link.to}
                        className="text-sm text-neutral-500 hover:text-neutral-950 transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="border-t border-neutral-200/80 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-neutral-500">
          <p>
            © {new Date().getFullYear()} {t("common.brand")}.{" "}
            {t("footer.rights")}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-5">
            <Link
              to="/about"
              className="underline underline-offset-4 hover:text-neutral-950 transition"
            >
              {t("footer.privacy")}
            </Link>
            <Link
              to="/about"
              className="underline underline-offset-4 hover:text-neutral-950 transition"
            >
              {t("footer.terms")}
            </Link>
            <Link
              to="/about"
              className="underline underline-offset-4 hover:text-neutral-950 transition"
            >
              {t("footer.cookies")}
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
