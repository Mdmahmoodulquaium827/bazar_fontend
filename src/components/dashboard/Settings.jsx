import { useState } from "react";
import { useLanguage } from "../context/LanguageContext";

export default function Settings() {
  const { t } = useLanguage();
  const [prefs, setPrefs] = useState({
    orderUpdates: true,
    promotions: false,
    twoFactor: true,
  });

  const toggleItems = t("dashboard.toggles");

  const toggle = (key) => {
    setPrefs((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="bg-white border border-neutral-200/80 shadow-[0_4px_24px_rgba(15,23,42,0.04)] rounded-[24px] p-6 sm:p-8 max-w-2xl">
      <h2 className="text-xl font-bold text-neutral-950 mb-1">
        {t("dashboard.settingsTitle")}
      </h2>
      <p className="text-sm text-neutral-500 mb-6">
        {t("dashboard.settingsSubtitle")}
      </p>

      <div className="divide-y divide-neutral-100">
        {toggleItems.map((item) => {
          const enabled = prefs[item.key];
          return (
            <div
              key={item.key}
              className="flex items-center justify-between gap-4 py-4"
            >
              <div className="min-w-0">
                <h3 className="text-sm font-semibold text-neutral-900">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-neutral-500 mt-0.5">
                  {item.description}
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={enabled}
                onClick={() => toggle(item.key)}
                className={`relative inline-flex h-6 w-11 shrink-0 rounded-full transition-colors cursor-pointer ${
                  enabled ? "bg-neutral-950" : "bg-neutral-200"
                }`}
              >
                <span
                  className={`inline-block h-5 w-5 transform rounded-full bg-white shadow-xs transition-transform mt-0.5 ${
                    enabled ? "translate-x-5.5" : "translate-x-0.5"
                  }`}
                />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
