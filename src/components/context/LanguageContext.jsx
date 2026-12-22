import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { translations } from "../../i18n/translations";

// eslint-disable-next-line react-refresh/only-export-components
export const LanguageContext = createContext();

const LANG_STORAGE_KEY = "bazar_lang_v1";

function readInitialLanguage() {
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    return saved === "bn" || saved === "en" ? saved : "en";
  } catch {
    return "en";
  }
}

function getByPath(obj, path) {
  return path.split(".").reduce((acc, part) => (acc == null ? undefined : acc[part]), obj);
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(readInitialLanguage);

  useEffect(() => {
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage errors in restricted contexts
    }
    document.documentElement.lang = lang;
  }, [lang]);

  const t = useCallback(
    (path) => {
      const value = getByPath(translations[lang], path);
      if (value !== undefined) return value;
      const fallback = getByPath(translations.en, path);
      return fallback !== undefined ? fallback : path;
    },
    [lang]
  );

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useLanguage() {
  return useContext(LanguageContext);
}
