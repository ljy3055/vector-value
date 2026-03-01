"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer } from "recharts";
import { TrendingUp, Target, Award, Zap, Rocket, BookOpen, Heart, Lightbulb } from "lucide-react";

export default function ProfilePage() {
  const { t, language } = useLanguage();

  // Radar chart data
  const radarData = [
    { skill: language === "en" ? "Mechanical" : "机械设计", value: 90, fullMark: 100 },
    { skill: language === "en" ? "Embedded" : "嵌入式开发", value: 85, fullMark: 100 },
    { skill: language === "en" ? "AI Fullstack" : "AI全栈", value: 80, fullMark: 100 },
    { skill: language === "en" ? "Dialogue" : "对话逻辑", value: 88, fullMark: 100 },
    { skill: language === "en" ? "Business" : "商业思维", value: 75, fullMark: 100 },
  ];

  // Tag cloud data
  const tags = [
    { name: language === "en" ? "Cross-border" : "跨界", color: "bg-orange-100 text-orange-700" },
    { name: language === "en" ? "Precision" : "精密", color: "bg-amber-100 text-amber-700" },
    { name: language === "en" ? "Solution-focused" : "方案聚焦", color: "bg-yellow-100 text-yellow-700" },
    { name: language === "en" ? "Fast Learning" : "快速学习", color: "bg-lime-100 text-lime-700" },
    { name: language === "en" ? "Hardware-driven" : "硬件驱动", color: "bg-green-100 text-green-700" },
    { name: language === "en" ? "Systematic" : "系统化", color: "bg-teal-100 text-teal-700" },
    { name: language === "en" ? "Pragmatic" : "务实", color: "bg-cyan-100 text-cyan-700" },
    { name: language === "en" ? "Innovative" : "创新", color: "bg-sky-100 text-sky-700" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="h-full"
    >
      <div className="rounded-3xl p-6 h-full overflow-auto">
        {/* First Row: Info Card + Philosophy */}
        <div className="flex gap-6 items-start mb-6">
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

          {/* Philosophy Bento Box - Right (Aligned with Info Card) */}
          <div className="flex-1 bg-white/80 backdrop-blur-md rounded-3xl p-4 shadow-sm border border-gray-100 flex flex-col justify-between h-[160px]">
            <div className="border-l-4 border-orange-600 pl-3">
              <p className="text-lg font-bold text-gray-800">
                {language === "en"
                  ? "Operate Yourself as a High-Growth Corporation"
                  : "把自己当成一家公司来经营"}
              </p>
            </div>
            {/* Growth Icons */}
            <div className="flex gap-3 mt-2">
              <motion.div whileHover={{ scale: 1.1 }} className="p-1.5 bg-orange-100 rounded-lg">
                <TrendingUp className="w-4 h-4 text-orange-600" />
              </motion.div>
              <motion.div whileHover={{ scale: 1.1 }} className="p-1.5 bg-amber-100 rounded-lg">
                <Target className="w-4 h-4 text-amber-600" />
              </motion.div>
              <motion.div whileHover={{ scale: 1.1 }} className="p-1.5 bg-yellow-100 rounded-lg">
                <Zap className="w-4 h-4 text-yellow-600" />
              </motion.div>
              <motion.div whileHover={{ scale: 1.1 }} className="p-1.5 bg-lime-100 rounded-lg">
                <Rocket className="w-4 h-4 text-lime-600" />
              </motion.div>
              <motion.div whileHover={{ scale: 1.1 }} className="p-1.5 bg-green-100 rounded-lg">
                <BookOpen className="w-4 h-4 text-green-600" />
              </motion.div>
              <motion.div whileHover={{ scale: 1.1 }} className="p-1.5 bg-teal-100 rounded-lg">
                <Award className="w-4 h-4 text-teal-600" />
              </motion.div>
              <motion.div whileHover={{ scale: 1.1 }} className="p-1.5 bg-cyan-100 rounded-lg">
                <Heart className="w-4 h-4 text-cyan-600" />
              </motion.div>
              <motion.div whileHover={{ scale: 1.1 }} className="p-1.5 bg-sky-100 rounded-lg">
                <Lightbulb className="w-4 h-4 text-sky-600" />
              </motion.div>
            </div>
          </div>
        </div>

        {/* Second Row: Radar Chart + Right Column */}
        <div className="flex gap-6">
          {/* Left: Ability Radar Chart */}
          <div className="w-1/2 bg-white/80 backdrop-blur-md rounded-3xl p-6 shadow-sm border border-gray-100">
            <h3 className="text-base font-bold text-gray-800 mb-4">
              {language === "en" ? "Ability Radar" : "能力雷达图"}
            </h3>
            <div className="h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                  <PolarGrid stroke="#e5e7eb" />
                  <PolarAngleAxis
                    dataKey="skill"
                    tick={{ fill: "#6b7280", fontSize: 11 }}
                  />
                  <PolarRadiusAxis
                    angle={90}
                    domain={[0, 100]}
                    tick={{ fill: "#9ca3af", fontSize: 10 }}
                  />
                  <Radar
                    name="Ability"
                    dataKey="value"
                    stroke="#EA580C"
                    fill="#FDE047"
                    fillOpacity={0.5}
                    strokeWidth={2}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Right Column: Tag Cloud + Book Display */}
          <div className="w-1/2 flex flex-col gap-6">
            {/* Tag Cloud */}
            <div className="bg-white/80 backdrop-blur-md rounded-3xl p-6 shadow-sm border border-gray-100">
              <h3 className="text-base font-bold text-gray-800 mb-4">
                {language === "en" ? "Keywords" : "关键词"}
              </h3>
              <div className="flex flex-wrap gap-2">
                {tags.map((tag, index) => (
                  <motion.span
                    key={tag.name}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.05 }}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium ${tag.color}`}
                  >
                    {tag.name}
                  </motion.span>
                ))}
              </div>
            </div>

            {/* Book Display */}
            <div className="bg-white/80 backdrop-blur-md rounded-3xl p-6 shadow-sm border border-gray-100">
              <h3 className="text-base font-bold text-gray-800 mb-4">
                {language === "en" ? "Published Translation" : "译著展示"}
              </h3>
              <div className="flex gap-4">
                {/* Book Image */}
                <div className="w-24 shrink-0">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="relative w-full aspect-[3/4] rounded-lg overflow-hidden shadow-md"
                  >
                    <Image
                      src="/images/coaching-book.jpg"
                      alt="Coaching A to Z"
                      fill
                      className="object-cover"
                    />
                  </motion.div>
                </div>

                {/* Book Info */}
                <div className="flex flex-col justify-center">
                  <span className="inline-block px-2 py-1 bg-orange-600 text-white text-xs font-medium rounded mb-2 w-fit">
                    {language === "en" ? "Intellectual Capital" : "知识资产"}
                  </span>
                  <h4 className="text-lg font-bold text-gray-800 mb-1">Coaching A to Z</h4>
                  <p className="text-xs text-gray-500 mb-2">Haesun Moon 著 | LJY 译</p>
                  <p className="text-sm text-gray-600">
                    {language === "en"
                      ? "Explore the extraordinary power in ordinary language."
                      : "探索平凡语言中的非凡力量。"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
