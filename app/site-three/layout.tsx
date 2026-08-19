import { JetBrains_Mono } from "next/font/google";

import "./site-three.css";

import DesignSwitch from "@/components/DesignSwitch";
import SiteThreeHeader from "@/components/site-three/Header";
import SiteThreeFooter from "@/components/site-three/Footer";

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--s3-mono",
});

export default function SiteThreeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={`${mono.variable} site-three`}>
      <DesignSwitch current="three" />
      <SiteThreeHeader />
      {children}
      <SiteThreeFooter />
    </div>
  );
}
