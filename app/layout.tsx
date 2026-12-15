import "./css/style.css";

import type { Metadata } from "next";
import { Inter } from "next/font/google";

import { siteUrl } from "@/lib/site";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Guido Santillan · Software Engineer in Berlin, building AI products",
  description:
    "Software Engineer in Berlin, building AI products with React, TypeScript and Next.js. Trained as a mechatronics engineer.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} font-inter bg-white tracking-tight text-gray-900 antialiased`}>
        <div className="flex min-h-screen flex-col overflow-hidden supports-[overflow:clip]:overflow-clip">
          {children}
        </div>
      </body>
    </html>
  );
}
