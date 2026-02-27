"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { Lightbulb } from "lucide-react";

export default function BuzInsightsPage() {
  const { t, language } = useLanguage();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="h-full"
    >
      <div className="bg-white rounded-3xl p-8 shadow-sm h-full flex items-center justify-center">
        <div className="text-center">
          <div className="w-20 h-20 bg-[#F4F7F6] rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Lightbulb className="w-10 h-10 text-[#FF5722]" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">{t("bento.buz-insights")}</h2>
          <p className="text-gray-400">
            {language === "en" ? "Coming Soon" : "即将上线"}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
