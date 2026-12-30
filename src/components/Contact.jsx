import { useState } from "react";
import { useLanguage } from "./context/LanguageContext";
import { submitContactMessageApi } from "../api/client";

import emailIcon from "../assets/image/mailicon.ico";
import phoneIcon from "../assets/image/phoneicon.ico";
import locationIcon from "../assets/image/locationicon.ico";

const CARD_ICONS = [emailIcon, phoneIcon, locationIcon];

export default function Contact() {
  const { t } = useLanguage();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const contactCards = t("contact.cards");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitted(false);
    setSubmitting(true);
    try {
      await submitContactMessageApi({
        name: form.name.trim(),
        email: form.email.trim(),
        message: form.message.trim(),
      });
      setSubmitted(true);
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      setError(
        err.message ||
          "Failed to send message. Please ensure your message is at least 10 characters."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="max-w-6xl mx-auto px-3 sm:px-6 pt-7 sm:pt-10 pb-8">
      <div className="text-center max-w-2xl mx-auto mb-8">
        <span className="inline-flex items-center px-3.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200/60 mb-3">
          {t("contact.badge")}
        </span>
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-neutral-950">
          {t("contact.title")}
        </h1>
        <p className="text-sm sm:text-base text-neutral-500 mt-2">
          {t("contact.subtitle")}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.45fr] gap-6 items-start">
        {/* Left: Info Cards */}
        <div className="space-y-4">
          {contactCards.map((card, idx) => (
            <div
              key={card.title}
              className="bg-white border border-neutral-200/80 shadow-[0_4px_24px_rgba(15,23,42,0.04)] rounded-[22px] p-5 flex items-start gap-4"
            >
              <div className="w-11 h-11 rounded-xl bg-neutral-100 border border-neutral-200/60 flex items-center justify-center shrink-0">
                <img
                  src={CARD_ICONS[idx]}
                  alt=""
                  className="w-6 h-6 object-contain"
                />
              </div>
              <div className="min-w-0">
                <h2 className="text-sm font-bold text-neutral-950">
                  {card.title}
                </h2>
                <p className="text-sm font-medium text-neutral-800 mt-0.5 break-all">
                  {card.detail}
                </p>
                <p className="text-xs text-neutral-500 mt-1">{card.sub}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Right: Contact Form */}
        <div className="bg-white border border-neutral-200/80 shadow-[0_4px_24px_rgba(15,23,42,0.04)] rounded-[28px] p-6 sm:p-8">
          <h2 className="text-xl font-bold text-neutral-950 mb-1">
            {t("contact.formTitle")}
          </h2>
          <p className="text-sm text-neutral-500 mb-6">
            {t("contact.formSubtitle")}
          </p>

          {submitted && (
            <div className="mb-5 p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-medium">
              {t("contact.successMsg")}
            </div>
          )}

          {error && (
            <div className="mb-5 p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-sm font-medium">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-neutral-700 mb-1.5">
                {t("contact.fullName")}
              </label>
              <input
                type="text"
                required
                minLength={2}
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder={t("contact.namePlaceholder")}
                className="w-full rounded-xl border border-neutral-200 bg-[#F6F6F7] px-4 py-3 text-sm text-neutral-900 placeholder:text-neutral-400 outline-none focus:bg-white focus:border-neutral-900 transition"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-neutral-700 mb-1.5">
                {t("contact.email")}
              </label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@example.com"
                className="w-full rounded-xl border border-neutral-200 bg-[#F6F6F7] px-4 py-3 text-sm text-neutral-900 placeholder:text-neutral-400 outline-none focus:bg-white focus:border-neutral-900 transition"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-neutral-700 mb-1.5">
                {t("contact.message")}
              </label>
              <textarea
                required
                minLength={10}
                rows="4"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder={t("contact.messagePlaceholder")}
                className="w-full rounded-xl border border-neutral-200 bg-[#F6F6F7] px-4 py-3 text-sm text-neutral-900 placeholder:text-neutral-400 outline-none focus:bg-white focus:border-neutral-900 transition resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-b from-neutral-800 to-neutral-950 hover:from-neutral-700 hover:to-neutral-900 disabled:opacity-60 text-white text-sm font-semibold shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_2px_8px_rgba(0,0,0,0.18)] transition cursor-pointer"
            >
              {submitting ? "Sending..." : t("contact.sendMessage")}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
