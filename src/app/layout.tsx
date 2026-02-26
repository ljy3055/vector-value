import type { Metadata } from "next";
import "./globals.css";
import LayoutClient from "@/components/LayoutClient";
import { LanguageProvider } from "@/context/LanguageContext";
import { SidebarProvider } from "@/context/SidebarContext";

export const metadata: Metadata = {
  title: "Vector Value",
  description: "Personal Website - Industrial Precision Dashboard",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <LanguageProvider>
          <SidebarProvider>
            <LayoutClient>{children}</LayoutClient>
          </SidebarProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
