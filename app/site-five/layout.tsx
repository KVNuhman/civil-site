import { Cormorant_Garamond, Outfit } from "next/font/google";

import "./site-five.css";

import DesignSwitch from "@/components/DesignSwitch";
import SiteFiveHeader from "@/components/site-five/Header";
import SiteFiveFooter from "@/components/site-five/Footer";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--s5-serif",
});

const sans = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--s5-sans",
});

export default function SiteFiveLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={`${serif.variable} ${sans.variable} site-five`}>
      <DesignSwitch current="five" />
      <SiteFiveHeader />
      {children}
      <SiteFiveFooter />
    </div>
  );
}
