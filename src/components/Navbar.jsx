import { useContext, useEffect, useRef, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { CartContext } from "./context/CartContext";
import { useLanguage } from "./context/LanguageContext";
import { formatCategory } from "../i18n/translations";
import { auth } from "./firebase";

import locationIcon from "../assets/image/locationicon.ico";
import logo from "../assets/image/logo.ico";

const CATEGORY_SLUGS = ["fashion", "groceries", "fragrances", "furniture", "beauty"];

export default function Navbar() {
  const [user, setUser] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [catOpen, setCatOpen] = useState(false);
  const dropdownRef = useRef(null);

  const navigate = useNavigate();
  const { cart, setCart } = useContext(CartContext);
  const { lang, setLang, t } = useLanguage();

  const totalItems = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setCatOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const handleLogout = async () => {
    try {
      setCart([]);
      await signOut(auth);
      setMenuOpen(false);
      setCatOpen(false);
      navigate("/");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  const closeAll = () => {
    setMenuOpen(false);
    setCatOpen(false);
  };

  const navLinkClass = ({ isActive }) =>
    `px-3.5 py-2 rounded-xl text-sm font-medium transition-colors duration-200 whitespace-nowrap ${
      isActive
        ? "bg-neutral-100 text-neutral-950 font-semibold"
        : "text-neutral-600 hover:bg-neutral-100/80 hover:text-neutral-950"
    }`;

  const mobileLinkClass = ({ isActive }) =>
    `block px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors duration-200 ${
      isActive
        ? "bg-neutral-100 text-neutral-950 font-semibold"
        : "text-neutral-700 hover:bg-neutral-50"
    }`;

  return (
    <>
      {/* Top Location & Language Strip */}
      <div className="w-full bg-white border-b border-neutral-200/70">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-1.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 min-w-0">
            <img
              src={locationIcon}
              alt=""
              className="w-4 h-4 object-contain shrink-0 opacity-80"
            />
            <p className="text-xs text-neutral-600 font-medium truncate">
              {t("common.location")}
            </p>
          </div>

          <div
            className="flex items-center gap-1 bg-neutral-100 p-0.5 rounded-lg shrink-0"
            role="group"
            aria-label="Language switcher"
          >
            <button
              type="button"
              onClick={() => setLang("en")}
              aria-pressed={lang === "en"}
              className={`px-2 py-0.5 rounded-md text-[11px] font-semibold transition cursor-pointer ${
                lang === "en"
                  ? "bg-white text-neutral-950 shadow-xs"
                  : "text-neutral-500 hover:text-neutral-800"
              }`}
            >
              ENG
            </button>
            <button
              type="button"
              onClick={() => setLang("bn")}
              aria-pressed={lang === "bn"}
              className={`px-2 py-0.5 rounded-md text-[11px] font-semibold transition cursor-pointer ${
                lang === "bn"
                  ? "bg-white text-neutral-950 shadow-xs"
                  : "text-neutral-500 hover:text-neutral-800"
              }`}
            >
              BNG
            </button>
          </div>
        </div>
      </div>

      {/* Floating Sticky Navbar */}
      <header className="sticky top-0 sm:top-2.5 z-50 w-full px-3 sm:px-6 pt-2.5 sm:pt-3">
        <div className="max-w-[1360px] mx-auto bg-white/95 backdrop-blur-md border border-neutral-200/80 shadow-[0_6px_28px_rgba(15,23,42,0.06)] rounded-2xl px-3.5 sm:px-5 py-2.5">
          <div className="flex items-center justify-between gap-3">
            {/* Brand Logo + Wordmark */}
            <Link
              to="/"
              onClick={closeAll}
              className="flex items-center gap-2.5 shrink-0 group"
            >
              <img
                src={logo}
                alt="Bazar Logo"
                className="w-9 h-9 sm:w-10 sm:h-10 object-contain rounded-xl transition-transform duration-200 group-hover:scale-105"
              />
              <span className="text-xl sm:text-2xl font-extrabold tracking-tight text-neutral-950">
                {t("common.brand")}
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              <NavLink to="/" end className={navLinkClass}>
                {t("nav.home")}
              </NavLink>
              <NavLink to="/products" className={navLinkClass}>
                {t("nav.products")}
              </NavLink>
              <NavLink to="/about" className={navLinkClass}>
                {t("nav.about")}
              </NavLink>
              <NavLink to="/contact" className={navLinkClass}>
                {t("nav.contact")}
              </NavLink>

              {/* Categories Dropdown */}
              <div className="relative" ref={dropdownRef}>
                <button
                  type="button"
                  onClick={() => setCatOpen((prev) => !prev)}
                  className={`flex items-center gap-1 px-3.5 py-2 rounded-xl text-sm font-medium transition-colors duration-200 cursor-pointer whitespace-nowrap ${
                    catOpen
                      ? "bg-neutral-100 text-neutral-950"
                      : "text-neutral-600 hover:bg-neutral-100/80 hover:text-neutral-950"
                  }`}
                  aria-expanded={catOpen}
                  aria-haspopup="menu"
                >
                  {t("nav.categories")}
                  <svg
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      catOpen ? "rotate-180" : ""
                    }`}
                    viewBox="0 0 20 20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path
                      d="M5 7.5L10 12.5L15 7.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>

                {catOpen && (
                  <div
                    role="menu"
                    className="absolute left-0 top-full mt-2 w-52 bg-white border border-neutral-200/80 rounded-2xl shadow-[0_12px_36px_rgba(15,23,42,0.1)] p-1.5 z-50"
                  >
                    {CATEGORY_SLUGS.map((slug) => (
                      <Link
                        key={slug}
                        to={`/products?category=${slug}`}
                        onClick={closeAll}
                        role="menuitem"
                        className="block px-3.5 py-2 rounded-xl text-sm text-neutral-700 hover:bg-neutral-100 hover:text-neutral-950 font-medium transition"
                      >
                        {formatCategory(slug === "fragrances" ? "perfume" : slug, lang)}
                      </Link>
                    ))}
                    <div className="border-t border-neutral-100 my-1" />
                    <Link
                      to="/products"
                      onClick={closeAll}
                      role="menuitem"
                      className="block px-3.5 py-2 rounded-xl text-xs font-semibold text-[#F04E23] hover:bg-orange-50 transition"
                    >
                      {t("common.viewAllProducts")} →
                    </Link>
                  </div>
                )}
              </div>
            </nav>

            {/* Right Side Actions */}
            <div className="flex items-center gap-2 shrink-0">
              {/* Cart Icon Button */}
              <Link
                to="/cards"
                onClick={closeAll}
                className="relative flex items-center justify-center w-10 h-10 rounded-xl border border-neutral-200/80 bg-white hover:bg-neutral-50 text-neutral-800 transition"
                aria-label={t("nav.shoppingCart")}
              >
                <svg
                  className="w-[18px] h-[18px]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <path d="M16 10a4 4 0 0 1-8 0" />
                </svg>
                {totalItems > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 min-w-[20px] h-5 px-1 bg-[#F04E23] text-white text-[11px] font-bold rounded-full flex items-center justify-center shadow-xs tabular-nums">
                    {totalItems > 99 ? "99+" : totalItems}
                  </span>
                )}
              </Link>

              {/* Desktop Action Buttons */}
              <div className="hidden lg:flex items-center gap-2">
                {user ? (
                  <>
                    <Link
                      to="/dashboard"
                      onClick={closeAll}
                      className="px-4 py-2 rounded-xl text-sm font-semibold bg-[#F04E23] hover:bg-[#d94118] text-white shadow-xs transition whitespace-nowrap"
                    >
                      {t("common.dashboard")}
                    </Link>
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="px-4 py-2 rounded-xl text-sm font-semibold bg-white hover:bg-neutral-50 text-neutral-900 border border-neutral-200 transition whitespace-nowrap cursor-pointer"
                    >
                      {t("common.logout")}
                    </button>
                  </>
                ) : (
                  <>
                    <Link
                      to="/products"
                      onClick={closeAll}
                      className="px-4 py-2 rounded-xl text-sm font-semibold bg-[#F04E23] hover:bg-[#d94118] text-white shadow-xs transition whitespace-nowrap"
                    >
                      {t("common.shopNow")}
                    </Link>
                    <Link
                      to="/login?redirect=/dashboard/profile"
                      onClick={closeAll}
                      className="px-4 py-2 rounded-xl text-sm font-semibold bg-white hover:bg-neutral-50 text-neutral-900 border border-neutral-200 transition whitespace-nowrap"
                    >
                      {t("common.signIn")}
                    </Link>
                  </>
                )}
              </div>

              {/* Mobile Menu Toggle */}
              <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                className="lg:hidden w-10 h-10 flex items-center justify-center rounded-xl border border-neutral-200/80 bg-white hover:bg-neutral-50 text-neutral-800 transition cursor-pointer"
                aria-label={menuOpen ? t("nav.closeMenu") : t("nav.openMenu")}
                aria-expanded={menuOpen}
              >
                {menuOpen ? (
                  <svg
                    className="w-5 h-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  >
                    <path d="M18 6L6 18M6 6l12 12" />
                  </svg>
                ) : (
                  <svg
                    className="w-5 h-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  >
                    <path d="M4 7h16M4 12h16M4 17h16" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          {/* Mobile / Tablet Navigation Panel */}
          {menuOpen && (
            <nav className="lg:hidden mt-3 pt-3 border-t border-neutral-200/70 space-y-3">
              <div className="flex flex-col gap-1">
                <NavLink to="/" end onClick={closeAll} className={mobileLinkClass}>
                  {t("nav.home")}
                </NavLink>
                <NavLink
                  to="/products"
                  onClick={closeAll}
                  className={mobileLinkClass}
                >
                  {t("nav.products")}
                </NavLink>
                <NavLink
                  to="/about"
                  onClick={closeAll}
                  className={mobileLinkClass}
                >
                  {t("nav.about")}
                </NavLink>
                <NavLink
                  to="/contact"
                  onClick={closeAll}
                  className={mobileLinkClass}
                >
                  {t("nav.contact")}
                </NavLink>
              </div>

              <div className="pt-2 border-t border-neutral-100">
                <p className="px-3.5 text-[11px] font-semibold uppercase tracking-wider text-neutral-400 mb-2">
                  {t("nav.browseCategories")}
                </p>
                <div className="flex flex-wrap gap-1.5 px-2">
                  {CATEGORY_SLUGS.map((slug) => (
                    <Link
                      key={slug}
                      to={`/products?category=${slug}`}
                      onClick={closeAll}
                      className="px-3 py-1.5 rounded-full text-xs font-medium bg-neutral-100 hover:bg-neutral-200 text-neutral-700 transition"
                    >
                      {formatCategory(slug === "fragrances" ? "perfume" : slug, lang)}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-neutral-100 grid grid-cols-2 gap-2">
                {user ? (
                  <>
                    <Link
                      to="/dashboard"
                      onClick={closeAll}
                      className="text-center px-4 py-2.5 rounded-xl text-sm font-semibold bg-[#F04E23] hover:bg-[#d94118] text-white transition"
                    >
                      {t("common.dashboard")}
                    </Link>
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="px-4 py-2.5 rounded-xl text-sm font-semibold bg-white hover:bg-neutral-50 text-neutral-900 border border-neutral-200 transition cursor-pointer"
                    >
                      {t("common.logout")}
                    </button>
                  </>
                ) : (
                  <>
                    <Link
                      to="/products"
                      onClick={closeAll}
                      className="text-center px-4 py-2.5 rounded-xl text-sm font-semibold bg-[#F04E23] hover:bg-[#d94118] text-white transition"
                    >
                      {t("common.shopNow")}
                    </Link>
                    <Link
                      to="/login?redirect=/dashboard/profile"
                      onClick={closeAll}
                      className="text-center px-4 py-2.5 rounded-xl text-sm font-semibold bg-white hover:bg-neutral-50 text-neutral-900 border border-neutral-200 transition"
                    >
                      {t("common.signIn")}
                    </Link>
                  </>
                )}
              </div>
            </nav>
          )}
        </div>
      </header>
    </>
  );
}
