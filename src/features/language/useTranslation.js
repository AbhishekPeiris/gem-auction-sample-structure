import { useLanguageStore } from "./languageStore";
import en from "./locales/en.json";
import si from "./locales/si.json";
import zh from "./locales/zh.json";

const translations = {
  en,
  si,
  zh,
};

export const useTranslation = () => {
  const language = useLanguageStore((state) => state.language);

  const t = (key) => {
    const keys = key.split(".");
    let value = translations[language];

    for (let k of keys) {
      value = value?.[k];
      if (!value) break;
    }

    return value || key;
  };

  return {
    t,
    language,
  };
};

// USAGE EXAMPLE:

// import { useTranslation } from "../features/language/useTranslation";

// function Navbar() {
//     const { t } = useTranslation();

//     return (
//         <nav>
//             <a>{t("navbar.home")}</a>
//             <a>{t("navbar.auctions")}</a>
//             <a>{t("navbar.store")}</a>
//         </nav>
//     );
// }


// **********************************************************************

// import { useLanguageStore } from "../features/language/languageStore";

// function LanguageSwitcher() {
//     const { language, setLanguage } = useLanguageStore();

//     return (
//         <select
//             value={language}
//             onChange={(e) => setLanguage(e.target.value)}
//             className="border rounded px-2 py-1"
//         >
//             <option value="en">English</option>
//             <option value="si">Sinhala</option>
//             <option value="zh">Chinese</option>
//         </select>
//     );
// }


