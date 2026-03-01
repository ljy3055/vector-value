"use client";

import { motion } from "framer-motion";
import Sidebar from "@/components/Sidebar";
import LanguageToggle from "@/components/LanguageToggle";
import { useLanguage } from "@/context/LanguageContext";

function Header() {
  const { t } = useLanguage();

  return (
    <header className="h-[120px] flex items-center justify-between shrink-0 pr-4">
      <div>
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl font-bold text-gray-900 tracking-tight"
        >
          {t("header.title")}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-lg text-gray-500 mt-2"
        >
          {t("header.subtitle")}
        </motion.p>
      </div>
      <LanguageToggle />
    </header>
  );
}

export default function LayoutClient({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen overflow-hidden bg-[#F3EFE9] p-4 gap-4">
      {/* Sidebar - flex child with dynamic width */}
      <div className="shrink-0">
        <Sidebar />
      </div>

      {/* Main Content - flex-1, auto-fills remaining space */}
      <div className="flex-1 flex flex-col min-w-0">
        <Header />
        <main
          className="flex-1 overflow-hidden"
          style={{ height: "calc(100vh - 136px)" }}
        >
          {children}
        </main>
      </div>
    </div>
  );
}
