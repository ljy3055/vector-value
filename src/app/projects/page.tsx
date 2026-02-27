"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { FolderKanban, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function ProjectsPage() {
  const { t, language } = useLanguage();

  const projects = [
    {
      name: "ootd-generator",
      description: language === "en" ? "Personal outfit generator" : "个人穿搭生成器",
      color: "from-[#FF5722]/20 to-[#FF8A65]/20",
    },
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
            <FolderKanban className="w-8 h-8 text-[#FF5722]" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">{t("bento.projects")}</h2>
            <p className="text-gray-500">
              {language === "en" ? "Personal project showcase" : "个人项目展示"}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {projects.map((project, index) => (
            <motion.div
              key={project.name}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`p-6 bg-gradient-to-r ${project.color} rounded-2xl hover:shadow-md transition-shadow cursor-pointer group`}
            >
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{project.name}</h3>
              <p className="text-sm text-gray-500">{project.description}</p>
              <div className="mt-4 flex items-center text-[#FF5722] text-sm font-medium">
                <span>{language === "en" ? "View Project" : "查看项目"}</span>
                <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
