import { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { useLanguage } from "../context/LanguageContext";
import { auth } from "../firebase";
import { getMyProfileApi, updateMyProfileApi } from "../../api/client";

const PREF_KEY_MAP = {
  orderUpdates: "notifications",
  promotions: "newsletter",
  twoFactor: "darkMode",
};

export default function Settings() {
  const { t } = useLanguage();
  const [prefs, setPrefs] = useState({
    orderUpdates: true,
    promotions: false,
    twoFactor: true,
  });
  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState("");

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (!currentUser) return;
      try {
        const profile = await getMyProfileApi();
        if (profile?.prefs) {
          setPrefs({
            orderUpdates: Boolean(profile.prefs.notifications),
            promotions: Boolean(profile.prefs.newsletter),
            twoFactor: Boolean(profile.prefs.darkMode),
          });
        }
      } catch {
        // Keep defaults
      }
    });
    return () => unsubscribe();
  }, []);

  const toggleItems = t("dashboard.toggles");

  const toggle = async (key) => {
    const nextPrefs = { ...prefs, [key]: !prefs[key] };
    setPrefs(nextPrefs);
    setSavedMsg("");

    if (!auth.currentUser) return;

    setSaving(true);
    try {
      await updateMyProfileApi({
        prefs: {
          notifications: nextPrefs.orderUpdates,
          newsletter: nextPrefs.promotions,
          darkMode: nextPrefs.twoFactor,
        },
      });
      setSavedMsg("Preferences saved");
      setTimeout(() => setSavedMsg(""), 2000);
    } catch (err) {
      console.warn(
        `Failed to save ${PREF_KEY_MAP[key] || key}:`,
        err.message
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="bg-white border border-neutral-200/80 shadow-[0_4px_24px_rgba(15,23,42,0.04)] rounded-[24px] p-6 sm:p-8 max-w-2xl">
      <div className="flex items-start justify-between gap-3 mb-6">
        <div>
          <h2 className="text-xl font-bold text-neutral-950 mb-1">
            {t("dashboard.settingsTitle")}
          </h2>
          <p className="text-sm text-neutral-500">
            {t("dashboard.settingsSubtitle")}
          </p>
        </div>
        {(saving || savedMsg) && (
          <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full shrink-0">
            {saving ? "Saving..." : savedMsg}
          </span>
        )}
      </div>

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
