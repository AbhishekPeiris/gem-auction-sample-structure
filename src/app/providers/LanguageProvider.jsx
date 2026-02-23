import { useEffect } from "react";
import { useLanguageStore } from "../../features/language/languageStore";

export default function LanguageProvider({ children }) {
  const { language } = useLanguageStore();

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return children;
}
