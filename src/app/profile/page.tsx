"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { User2, MapPin, Calendar, GraduationCap } from "lucide-react";

export default function ProfilePage() {
  const { t, language } = useLanguage();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="h-full"
    >
      <div className="bg-white rounded-3xl p-8 shadow-sm h-full overflow-auto">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-16 h-16 bg-gradient-to-br from-[#FF5722] to-[#FF8A65] rounded-2xl flex items-center justify-center">
            <User2 className="w-8 h-8 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">{t("profile.name")}</h2>
            <p className="text-gray-500">
              {language === "en" ? "Mechanical Engineering" : "机械设计制造及其自动化"}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
            <GraduationCap className="w-5 h-5 text-[#FF5722]" />
            <div>
              <p className="text-xs text-gray-400">{language === "en" ? "School" : "学校"}</p>
              <p className="text-sm font-medium text-gray-700">XDU {language === "en" ? "(Xidian University)" : "(西安电子科技大学)"}</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
            <Calendar className="w-5 h-5 text-[#FF5722]" />
            <div>
              <p className="text-xs text-gray-400">{language === "en" ? "Age" : "年龄"}</p>
              <p className="text-sm font-medium text-gray-700">19 {language === "en" ? "years old" : "岁"}</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
            <MapPin className="w-5 h-5 text-[#FF5722]" />
            <div>
              <p className="text-xs text-gray-400">{language === "en" ? "Location" : "位置"}</p>
              <p className="text-sm font-medium text-gray-700">Hangzhou</p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
