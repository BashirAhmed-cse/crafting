import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import { Anek_Bangla, Hind_Siliguri } from "next/font/google";
import { DiagramDefs } from "@/components/diagram";
import { Nav } from "@/components/nav";
import "./globals.css";

const anek = Anek_Bangla({ variable: "--font-anek", subsets: ["bengali", "latin"], weight: ["500", "600", "700"] });
const hind = Hind_Siliguri({ variable: "--font-hind", subsets: ["bengali", "latin"], weight: ["400", "500", "600"] });

export const metadata: Metadata = {
  title: { default: "CottonCraft Studio", template: "%s | CottonCraft Studio" },
  description: "কটন কর্ডের আটটি পণ্য, এক এক ধাপে বানানো শিখুন।",
  appleWebApp: { capable: true, title: "CottonCraft", statusBarStyle: "default" },
};
export const viewport: Viewport = { themeColor: "#f7f3ea", width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="bn" className={`${anek.variable} ${hind.variable} antialiased`}>
      <body className="min-h-dvh lg:pl-60">
        <DiagramDefs />
        <Suspense fallback={null}>
          <Nav />
        </Suspense>
        {children}
      </body>
    </html>
  );
}
