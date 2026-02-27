"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { Cpu } from "lucide-react";

export default function TechReviewPage() {
  const { t, language } = useLanguage();

  const techStack = [
    "React", "Next.js", "TypeScript", "Node.js", "Python", "Rust",
    "Tailwind CSS", "Framer Motion", "PostgreSQL", "Docker"
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="h-full"
    >
      <div className="bg-white rounded-3xl p-8 shadow-sm h-full overflow-auto">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-16 h-16 bg-[#F4F7F6] rounded-2xl flex items-center justify-center">
            <Cpu className="w-8 h-8 text-[#FF5722]" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">{t("bento.tech-review")}</h2>
            <p className="text-gray-500">
              {language === "en" ? "Tech stack & reviews" : "技术栈与评测"}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          {techStack.map((tech, index) => (
            <motion.span
              key={tech}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              className="px-4 py-2 bg-gray-100 rounded-xl text-sm font-medium text-gray-700 hover:bg-[#FF5722]/10 hover:text-[#FF5722] transition-colors cursor-default"
            >
              {tech}
            </motion.span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
