"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";

export default function ProfilePage() {
  const { t, language } = useLanguage();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="h-full"
    >
      <div className="rounded-3xl p-6 h-full overflow-auto">
        {/* 两列布局：个人信息卡 + 理念便当盒 */}
        <div className="flex gap-6 items-start">
          {/* Info Card - Left */}
          <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-3xl border border-[#FF5722]/20 shadow-sm">
            {/* Avatar - Full Frame */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              whileHover={{ scale: 1.02 }}
              className="relative w-24 h-24 shrink-0 rounded-2xl overflow-hidden ring-2 ring-[#FF5722]"
            >
              <Image
                src="/images/avatar.png"
                alt="Avatar"
                fill
                className="object-cover"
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
                  <span className="text-xs">{t("profile.age")}</span>
                </div>
                <div className="flex items-center gap-1.5 text-gray-600">
                  <span className="text-xs">{t("profile.location")}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Philosophy Bento Box - Right (Flat Strip) */}
          <div className="flex-1 bg-white/80 backdrop-blur-md rounded-3xl py-3 px-4 shadow-sm border border-gray-100 flex items-center">
            <div className="border-l-4 border-orange-600 pl-3">
              <p className="text-lg font-bold text-gray-800">
                {language === "en"
                  ? "Operate Yourself as a High-Growth Corporation"
                  : "把自己当成一家公司来经营"}
              </p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
