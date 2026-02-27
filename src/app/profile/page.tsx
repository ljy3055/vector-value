"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { MapPin, Calendar, GraduationCap } from "lucide-react";

export default function ProfilePage() {
  const { t, language } = useLanguage();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="h-full"
    >
      <div className="bg-white rounded-3xl p-6 shadow-sm h-full overflow-auto">
        {/* Info Card - Top Right */}
        <div className="flex justify-start mb-8">
          <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-3xl border border-[#FF5722]/20 shadow-sm">
            {/* Avatar - Top Right Position */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              whileHover={{ scale: 1.02 }}
              className="relative w-24 h-24 shrink-0"
            >
              <div className="w-full h-full rounded-2xl overflow-hidden bg-gradient-to-br from-[#FF5722] to-[#FF8A65] p-0.5">
                <div className="w-full h-full rounded-2xl bg-white flex items-center justify-center overflow-hidden">
                  <Image
                    src="/images/avatar.png"
                    alt="Avatar"
                    width={92}
                    height={92}
                    className="object-cover"
                  />
                </div>
              </div>
              {/* Subtle breathing animation */}
              <motion.div
                className="absolute inset-0 rounded-2xl border-2 border-[#FF5722]/30"
                animate={{
                  scale: [1, 1.02, 1],
                  opacity: [0.2, 0.4, 0.2],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            </motion.div>

            {/* Text Info */}
            <div className="flex flex-col">
              <h2 className="text-xl font-bold text-gray-900">{t("profile.name")}</h2>
              <p className="text-sm text-gray-500">
                {language === "en" ? "Mechanical Engineering" : "机械设计制造及其自动化"}
              </p>
              <p className="text-xs text-gray-400">{t("profile.school")}</p>

              <div className="flex gap-4 mt-3">
                <div className="flex items-center gap-1.5 text-gray-600">
                  <Calendar className="w-3.5 h-3.5 text-[#FF5722]" />
                  <span className="text-xs">{t("profile.age")}</span>
                </div>
                <div className="flex items-center gap-1.5 text-gray-600">
                  <MapPin className="w-3.5 h-3.5 text-[#FF5722]" />
                  <span className="text-xs">{t("profile.location")}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Info Cards Grid */}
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
