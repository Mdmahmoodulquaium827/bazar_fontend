import { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import { auth } from "../firebase";

export default function Profile() {
  const { t } = useLanguage();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  const name =
    user?.displayName ||
    user?.email?.split("@")[0] ||
    t("dashboard.guestName");
  const email = user?.email || t("dashboard.notSignedIn");

  const initials = user?.displayName
    ? user.displayName
        .split(" ")
        .filter(Boolean)
        .map((word) => word[0])
        .slice(0, 2)
        .join("")
        .toUpperCase()
    : user?.email
      ? user.email.substring(0, 2).toUpperCase()
      : "BZ";

  return (
    <div className="bg-white border border-neutral-200/80 shadow-[0_4px_24px_rgba(15,23,42,0.04)] rounded-[24px] p-6 sm:p-8 max-w-2xl">
      <h2 className="text-xl font-bold text-neutral-950 mb-1">
        {t("dashboard.profileTitle")}
      </h2>
      <p className="text-sm text-neutral-500 mb-6">
        {t("dashboard.profileSubtitle")}
      </p>

      <div className="flex flex-col sm:flex-row sm:items-center gap-5 p-5 rounded-2xl bg-[#F6F6F7] border border-neutral-200/70">
        <div className="w-16 h-16 rounded-full bg-gradient-to-b from-neutral-800 to-neutral-950 text-white flex items-center justify-center text-xl font-bold shrink-0 shadow-xs">
          {initials}
        </div>
        <div className="min-w-0">
          <h3 className="text-lg font-bold text-neutral-950 truncate">
            {name}
          </h3>
          <p className="text-sm text-neutral-500 break-all">{email}</p>
        </div>
      </div>

      {!user && (
        <div className="mt-6">
          <Link
            to="/login?redirect=/dashboard/profile"
            className="inline-flex px-5 py-2.5 rounded-xl bg-gradient-to-b from-neutral-800 to-neutral-950 text-white text-sm font-semibold transition"
          >
            {t("dashboard.syncProfile")}
          </Link>
        </div>
      )}
    </div>
  );
}
