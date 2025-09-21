import { useState } from "react";
import { useTranslation } from "react-i18next";

export default function Navbar({ onToggleDarkMode,theme}) {
  const { t, i18n } = useTranslation();
  const toggleLanguage = () => {
    i18n.changeLanguage(i18n.language === "en" ? "ar" : "en");
    document.documentElement.dir = i18n.language === "ar" ? "rtl" : "ltr";
  };

    
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-blue-600 dark:bg-gray-800 text-white shadow-md">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
     
        <h1 className="text-xl font-bold">Naqla Sehia</h1>

       
        <ul className="hidden md:flex gap-6">
          <li>
            <a href="#" className="hover:text-gray-200 dark:hover:text-gray-400 transition">
              {t("home")}
            </a>
          </li>
          <li>
            <a href="#" className="hover:text-gray-200 dark:hover:text-gray-400 transition">
              {t("products")}
            </a>
          </li>
          <li>
            <a href="#" className="hover:text-gray-200 dark:hover:text-gray-400 transition">
              {t("about")}
            </a>
          </li>
        </ul>


        {/* Actions */}
        <div className="flex items-center gap-3">
      <button onClick={toggleLanguage} className="bg-white text-black px-3 py-1 rounded-md">
        {i18n.language === "en" ? "AR" : "EN"}
      </button>
      
          <button
            onClick={onToggleDarkMode}
            className="bg-white text-blue-600 px-3 py-1 rounded-md font-medium hover:bg-gray-100 transition dark:bg-gray-800 dark:text-white dark:hover:bg-gray-700"
          >
            {theme == "light" ? "dark" : "light"}
          </button>

          <button
            className="md:hidden text-white focus:outline-none"
            onClick={() => setIsOpen(!isOpen)}
          >
            ☰
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-blue-700 dark:bg-gray-800 px-4 py-2">
          <ul className="flex flex-col gap-3">
            <li>
              <a href="#" className="hover:text-gray-200 dark:hover:text-gray-400 transition">
                Home
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-gray-200 dark:hover:text-gray-400 transition">
                Products
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-gray-200 dark:hover:text-gray-400 transition">
                About
              </a>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}
