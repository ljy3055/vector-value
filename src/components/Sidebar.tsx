"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronLeft, ChevronRight, Github, LayoutDashboard, User2, FolderKanban, Lightbulb, Cpu } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useSidebarContext } from "@/context/SidebarContext";

const menuItems = [
  { key: "nav.dashboard", icon: LayoutDashboard, href: "/" },
  { key: "nav.profile", icon: User2, href: "/profile" },
  { key: "nav.projects", icon: FolderKanban, href: "/projects" },
  { key: "nav.buz-insights", icon: Lightbulb, href: "/buz-insights" },
  { key: "nav.tech-review", icon: Cpu, href: "/tech-review" },
];

function MenuItem({ item, collapsed }: { item: typeof menuItems[0]; collapsed: boolean }) {
  const pathname = usePathname();
  const isActive = pathname === item.href;
  const { t } = useLanguage();

  return (
    <Link href={item.href}>
      <motion.div
        className={`w-full flex items-center gap-3 p-3 rounded-2xl hover:bg-gray-50 transition-colors text-left group ${isActive ? "bg-gray-50" : ""}`}
        whileHover={{ x: 4 }}
        whileTap={{ scale: 0.98 }}
      >
        <item.icon className={`w-5 h-5 shrink-0 transition-colors ${isActive ? "text-[#FF5722]" : "text-gray-500 group-hover:text-[#FF5722]"}`} />
        <AnimatePresence mode="wait">
          {!collapsed && (
            <motion.span
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: "auto" }}
              exit={{ opacity: 0, width: 0 }}
              className={`text-sm font-medium whitespace-nowrap overflow-hidden ${isActive ? "text-[#FF5722]" : "text-gray-700 group-hover:text-[#FF5722]"}`}
            >
              {t(item.key)}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>
    </Link>
  );
}

export default function Sidebar() {
  const { collapsed, setCollapsed } = useSidebarContext();

  return (
    <motion.aside
      initial={false}
      animate={{ width: collapsed ? 80 : 280 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className="h-full bg-white rounded-3xl shadow-lg flex flex-col overflow-hidden shrink-0"
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-100">
        <AnimatePresence mode="wait">
          {!collapsed && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-2"
            >
              <div className="w-8 h-8 bg-[#FF5722] rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">VV</span>
              </div>
              <span className="font-semibold text-gray-800">Vector Value</span>
            </motion.div>
          )}
        </AnimatePresence>
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="w-8 h-8 rounded-lg bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors shrink-0"
        >
          {collapsed ? (
            <ChevronRight className="w-4 h-4 text-gray-600" />
          ) : (
            <ChevronLeft className="w-4 h-4 text-gray-600" />
          )}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-3 space-y-2 overflow-y-auto">
        {menuItems.map((item) => (
          <MenuItem key={item.key} item={item} collapsed={collapsed} />
        ))}
      </nav>

      {/* Footer */}
      <div className="p-3 border-t border-gray-100">
        <motion.a
          href="https://github.com/ljy3055"
          target="_blank"
          rel="noopener noreferrer"
          className="w-10 h-10 rounded-xl bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors mx-auto"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Github className="w-5 h-5 text-gray-700" />
        </motion.a>
      </div>
    </motion.aside>
  );
}
