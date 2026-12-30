import { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import { auth } from "../firebase";
import { getMyProfileApi, updateMyProfileApi } from "../../api/client";

export default function Profile() {
  const { t } = useLanguage();
  const [user, setUser] = useState(null);
  const [form, setForm] = useState({ name: "", phone: "", address: "" });
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (!currentUser) return;

      setLoading(true);
      try {
        const profile = await getMyProfileApi();
        setForm({
          name: profile?.name || currentUser.displayName || "",
          phone: profile?.phone || "",
          address: profile?.address || "",
        });
      } catch {
        setForm({
          name: currentUser.displayName || "",
          phone: "",
          address: "",
        });
      } finally {
        setLoading(false);
      }
    });
    return () => unsubscribe();
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage("");
    setError("");
    try {
      const updated = await updateMyProfileApi({
        name: form.name.trim(),
        phone: form.phone.trim(),
        address: form.address.trim(),
      });
      setForm({
        name: updated.name || "",
        phone: updated.phone || "",
        address: updated.address || "",
      });
      setMessage("Profile saved successfully!");
    } catch (err) {
      setError(err.message || "Could not update profile.");
    } finally {
      setSaving(false);
    }
  };

  const name =
    form.name ||
    user?.displayName ||
    user?.email?.split("@")[0] ||
    t("dashboard.guestName");
  const email = user?.email || t("dashboard.notSignedIn");

  const initials = name
    .split(" ")
    .filter(Boolean)
    .map((word) => word[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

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
          {initials || "BZ"}
        </div>
        <div className="min-w-0">
          <h3 className="text-lg font-bold text-neutral-950 truncate">
            {name}
          </h3>
          <p className="text-sm text-neutral-500 break-all">{email}</p>
        </div>
      </div>

      {!user ? (
        <div className="mt-6">
          <Link
            to="/login?redirect=/dashboard/profile"
            className="inline-flex px-5 py-2.5 rounded-xl bg-gradient-to-b from-neutral-800 to-neutral-950 text-white text-sm font-semibold transition"
          >
            {t("dashboard.syncProfile")}
          </Link>
        </div>
      ) : loading ? (
        <p className="mt-6 text-sm text-neutral-500">Loading profile...</p>
      ) : (
        <form onSubmit={handleSave} className="mt-6 space-y-4">
          {message && (
            <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm font-medium">
              {message}
            </div>
          )}
          {error && (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-sm font-medium">
              {error}
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-neutral-700 mb-1.5">
              Full Name
            </label>
            <input
              type="text"
              required
              minLength={2}
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full rounded-xl border border-neutral-200 bg-[#F6F6F7] px-3.5 py-2.5 text-sm outline-none focus:bg-white focus:border-neutral-900 transition"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-neutral-700 mb-1.5">
              Phone (optional, 01XXXXXXXXX)
            </label>
            <input
              type="tel"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              placeholder="017XXXXXXXX"
              className="w-full rounded-xl border border-neutral-200 bg-[#F6F6F7] px-3.5 py-2.5 text-sm outline-none focus:bg-white focus:border-neutral-900 transition"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-neutral-700 mb-1.5">
              Default Delivery Address
            </label>
            <textarea
              rows="3"
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              placeholder="House, Road, Area, City"
              className="w-full rounded-xl border border-neutral-200 bg-[#F6F6F7] px-3.5 py-2.5 text-sm outline-none focus:bg-white focus:border-neutral-900 transition resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={saving}
            className="px-6 py-2.5 rounded-xl bg-[#F04E23] hover:bg-[#d94118] disabled:opacity-60 text-white text-sm font-semibold transition cursor-pointer"
          >
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </form>
      )}
    </div>
  );
}
