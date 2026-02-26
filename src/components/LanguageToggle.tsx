"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

export default function LanguageToggle() {
  const { language, setLanguage } = useLanguage();

  return (
    <motion.button
      onClick={() => setLanguage(language === "en" ? "zh" : "en")}
      className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white shadow-sm hover:shadow-md transition-shadow text-sm font-medium text-gray-700"
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <span className={language === "en" ? "text-[#FF5722]" : "text-gray-400"}>EN</span>
      <span className="text-gray-300">/</span>
      <span className={language === "zh" ? "text-[#FF5722]" : "text-gray-400"}>中文</span>
    </motion.button>
  );
}
