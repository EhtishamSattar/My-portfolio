import type { Metadata } from "next";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import Cursor from "@/components/Cursor";

export const metadata: Metadata = {
  title: "Muhammad Ehtisham — iOS Developer",
  description:
    "iOS Developer building production Swift & SwiftUI apps. Amaze Health, Orb Pop, LinguaGo, FoodIntel. Based in Lahore, Pakistan.",
  openGraph: {
    title: "Muhammad Ehtisham — iOS Developer",
    description: "Production Swift & SwiftUI apps, shipped end to end to the App Store and Google Play.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <SmoothScroll />
        <Cursor />
        <div className="grain" aria-hidden />
        {children}
      </body>
    </html>
  );
}
