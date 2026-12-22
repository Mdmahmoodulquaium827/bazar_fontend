import { useState } from "react";
import {
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
} from "firebase/auth";
import { useNavigate, useSearchParams } from "react-router-dom";
import { auth } from "../firebase";
import { useLanguage } from "../context/LanguageContext";
import logo from "../../assets/image/logo.ico";

export default function Login() {
  const { t } = useLanguage();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorKey, setErrorKey] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirect = searchParams.get("redirect") || "/";

  const handleLogin = async (e) => {
    e.preventDefault();
    setErrorKey("");
    setSubmitting(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate(redirect);
    } catch {
      setErrorKey("login.invalidError");
    } finally {
      setSubmitting(false);
    }
  };

  const handleGoogleLogin = async () => {
    setErrorKey("");
    const googleProvider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, googleProvider);
      navigate(redirect);
    } catch {
      setErrorKey("login.googleError");
    }
  };

  return (
    <section className="max-w-md mx-auto px-4 sm:px-6 py-12 sm:py-16">
      <div className="bg-white border border-neutral-200/80 shadow-[0_8px_32px_rgba(15,23,42,0.06)] rounded-[28px] p-6 sm:p-9">
        <div className="flex flex-col items-center text-center mb-7">
          <img
            src={logo}
            alt="Bazar Logo"
            className="w-12 h-12 object-contain rounded-xl mb-3"
          />
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-950">
            {t("login.title")}
          </h1>
          <p className="text-sm text-neutral-500 mt-1">{t("login.subtitle")}</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-neutral-700 mb-1.5">
              {t("login.emailLabel")}
            </label>
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-neutral-200 bg-[#F6F6F7] px-4 py-3 text-sm text-neutral-900 placeholder:text-neutral-400 outline-none focus:bg-white focus:border-neutral-900 transition"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-neutral-700 mb-1.5">
              {t("login.passwordLabel")}
            </label>
            <input
              type="password"
              placeholder={t("login.passwordPlaceholder")}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-xl border border-neutral-200 bg-[#F6F6F7] px-4 py-3 text-sm text-neutral-900 placeholder:text-neutral-400 outline-none focus:bg-white focus:border-neutral-900 transition"
              required
            />
          </div>

          {errorKey && (
            <p className="text-xs sm:text-sm text-rose-600 bg-rose-50 border border-rose-200/80 rounded-xl px-3.5 py-2.5">
              {t(errorKey)}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3.5 rounded-xl bg-gradient-to-b from-neutral-800 to-neutral-950 hover:from-neutral-700 hover:to-neutral-900 disabled:opacity-60 text-white text-sm font-semibold shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_2px_8px_rgba(0,0,0,0.18)] transition cursor-pointer"
          >
            {submitting ? t("login.signingIn") : t("login.signIn")}
          </button>
        </form>

        <div className="flex items-center my-6">
          <hr className="flex-1 border-neutral-200" />
          <span className="px-3 text-xs font-medium text-neutral-400">
            {t("login.or")}
          </span>
          <hr className="flex-1 border-neutral-200" />
        </div>

        <button
          type="button"
          onClick={handleGoogleLogin}
          className="w-full flex items-center justify-center gap-3 bg-white border border-neutral-200 text-neutral-800 py-3 rounded-xl text-sm font-semibold hover:bg-neutral-50 transition cursor-pointer"
        >
          <img
            src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
            alt=""
            className="w-5 h-5"
          />
          {t("login.googleBtn")}
        </button>
      </div>
    </section>
  );
}
