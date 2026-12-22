import { NavLink, Outlet } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";

const NAV_ITEMS = [
  { key: "overview", to: "/dashboard", end: true },
  { key: "profile", to: "/dashboard/profile" },
  { key: "orders", to: "/dashboard/orders" },
  { key: "settings", to: "/dashboard/settings" },
];

export default function Dashboard() {
  const { t } = useLanguage();

  const linkStyle = ({ isActive }) =>
    `px-4 py-2.5 rounded-xl text-sm font-medium transition whitespace-nowrap ${
      isActive
        ? "bg-neutral-950 text-white shadow-xs font-semibold"
        : "text-neutral-600 hover:bg-neutral-100 hover:text-neutral-950"
    }`;

  return (
    <section className="max-w-[1360px] mx-auto px-3 sm:px-6 pt-7 sm:pt-10 pb-8">
      <div className="mb-6 px-1">
        <p className="text-xs font-semibold uppercase tracking-wider text-emerald-800 mb-1">
          {t("dashboard.accountEyebrow")}
        </p>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-950">
          {t("dashboard.title")}
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[240px_minmax(0,1fr)] gap-6 items-start">
        {/* Sidebar / Mobile Horizontal Pills */}
        <aside className="bg-white border border-neutral-200/80 shadow-[0_4px_24px_rgba(15,23,42,0.04)] rounded-[24px] p-2.5 sm:p-3 lg:sticky lg:top-28">
          <nav className="flex lg:flex-col gap-1.5 overflow-x-auto no-scrollbar">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={linkStyle}
              >
                {t(`dashboard.tabs.${item.key}`)}
              </NavLink>
            ))}
          </nav>
        </aside>

        {/* Main Panel */}
        <div className="min-w-0">
          <Outlet />
        </div>
      </div>
    </section>
  );
}
