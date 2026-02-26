"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { User2, FolderKanban, Lightbulb, Cpu, MapPin, Calendar } from "lucide-react";

// SVG Wave Component for vector feel
function VectorWave() {
  return (
    <svg viewBox="0 0 200 60" className="w-full h-10 opacity-60">
      <path
        d="M0 30 Q25 10, 50 30 T100 30 T150 30 T200 30"
        fill="none"
        stroke="#FF5722"
        strokeWidth="2"
      />
      <path
        d="M0 40 Q25 20, 50 40 T100 40 T150 40 T200 40"
        fill="none"
        stroke="#FF5722"
        strokeWidth="1.5"
        opacity="0.6"
      />
      <path
        d="M0 50 Q25 30, 50 50 T100 50 T150 50 T200 50"
        fill="none"
        stroke="#FF5722"
        strokeWidth="1"
        opacity="0.3"
      />
    </svg>
  );
}

// SVG Gear Component for industrial feel
function GearPattern() {
  return (
    <svg viewBox="0 0 120 120" className="absolute bottom-2 right-2 w-16 h-16 opacity-10">
      <circle cx="60" cy="60" r="25" fill="none" stroke="#FF5722" strokeWidth="8" />
      <circle cx="60" cy="60" r="15" fill="none" stroke="#FF5722" strokeWidth="4" />
      {[...Array(8)].map((_, i) => (
        <rect
          key={i}
          x="56"
          y="10"
          width="8"
          height="15"
          fill="#FF5722"
          transform={`rotate(${i * 45} 60 60)`}
        />
      ))}
    </svg>
  );
}

export default function Home() {
  const { t, language } = useLanguage();

  const bentoItems = [
    {
      key: "profile",
      title: t("bento.profile"),
      icon: User2,
      colSpan: "col-span-12 md:col-span-7",
      content: (
        <div className="flex flex-col h-full justify-between">
          <div>
            <div className="flex items-center gap-4 mb-3">
              <div className="w-14 h-14 bg-gradient-to-br from-[#FF5722] to-[#FF8A65] rounded-xl flex items-center justify-center shrink-0">
                <User2 className="w-7 h-7 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900">{t("profile.name")}</h3>
                <p className="text-gray-500 text-xs">{language === "en" ? "Mechatronics Engineering" : "机械电子工程"}</p>
                <p className="text-gray-400 text-xs">{t("profile.school")}</p>
              </div>
            </div>
            <div className="flex gap-4">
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
          <div className="mt-3">
            <VectorWave />
          </div>
        </div>
      ),
    },
    {
      key: "projects",
      title: t("bento.projects"),
      icon: FolderKanban,
      colSpan: "col-span-12 md:col-span-5",
      content: (
        <div className="h-full flex flex-col justify-between">
          <div>
            <div className="w-full h-12 bg-gradient-to-r from-[#FF5722]/20 to-[#FF8A65]/20 rounded-lg mb-2 flex items-center justify-center">
              <span className="text-[#FF5722] font-medium text-xs">ootd-generator</span>
            </div>
            <p className="text-gray-500 text-xs">
              {language === "en" ? "Personal project" : "个人项目"}
            </p>
          </div>
        </div>
      ),
    },
    {
      key: "buz-insights",
      title: t("bento.buz-insights"),
      icon: Lightbulb,
      colSpan: "col-span-12 md:col-span-5",
      content: (
        <div className="h-full flex items-center justify-center">
          <p className="text-gray-400 text-xs">
            {language === "en" ? "Coming Soon" : "即将上线"}
          </p>
        </div>
      ),
    },
    {
      key: "tech-review",
      title: t("bento.tech-review"),
      icon: Cpu,
      colSpan: "col-span-12 md:col-span-7",
      content: (
        <div className="h-full flex flex-col justify-between relative">
          <div className="flex flex-wrap gap-1.5">
            {["React", "Next.js", "TypeScript", "Node.js", "Python", "Rust"].map((tech) => (
              <span
                key={tech}
                className="px-2 py-1 bg-gray-100 rounded-md text-xs text-gray-700 font-medium"
              >
                {tech}
              </span>
            ))}
          </div>
          <div className="flex items-end justify-end">
            <GearPattern />
          </div>
        </div>
      ),
    },
  ];

  return (
    <div className="h-full grid grid-cols-12 gap-6">
      {bentoItems.map((item, index) => (
        <motion.div
          key={item.key}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className={`${item.colSpan} bg-white rounded-3xl p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col overflow-hidden`}
        >
          <div className="flex items-center gap-2.5 mb-3">
            <div className="w-8 h-8 bg-[#F4F7F6] rounded-lg flex items-center justify-center">
              <item.icon className="w-4 h-4 text-[#FF5722]" />
            </div>
            <h3 className="font-semibold text-gray-800 text-sm">{item.title}</h3>
          </div>
          {item.content}
        </motion.div>
      ))}
    </div>
  );
}
