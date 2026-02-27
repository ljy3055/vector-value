"use client";

import { createContext, useContext, useState, ReactNode } from "react";

type Language = "en" | "zh";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    "nav.dashboard": "Dashboard",
    "nav.profile": "Profile",
    "nav.projects": "Projects",
    "nav.buz-insights": "Buz-Insights",
    "nav.tech-review": "Tech-Review",
    "footer.github": "GitHub",
    "header.title": "Vector Value",
    "header.subtitle": "Engineering precision, Entrepreneurial vision",
    "bento.profile": "Profile",
    "bento.projects": "Projects",
    "bento.buz-insights": "Buz-Insights",
    "bento.tech-review": "Tech-Review",
    "profile.name": "LJY",
    "profile.major": "Mechanical Design & Manufacturing",
    "profile.school": "@ XDU",
    "profile.age": "19 years old",
    "profile.location": "Hangzhou",
    "projects.ootd": "ootd-generator",
  },
  zh: {
    "nav.dashboard": "仪表盘",
    "nav.profile": "个人资料",
    "nav.projects": "项目",
    "nav.buz-insights": "商业洞察",
    "nav.tech-review": "技术复盘",
    "footer.github": "GitHub",
    "header.title": "Vector Value",
    "header.subtitle": "工程师精度，企业家视野",
    "bento.profile": "个人资料",
    "bento.projects": "项目",
    "bento.buz-insights": "商业洞察",
    "bento.tech-review": "技术复盘",
    "profile.name": "LJY",
    "profile.major": "机械设计制造及其自动化",
    "profile.school": "@ 西安电子科技大学",
    "profile.age": "19岁",
    "profile.location": "杭州",
    "projects.ootd": "ootd-generator",
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("en");

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
