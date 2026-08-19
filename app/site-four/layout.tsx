import { Barlow, Barlow_Condensed } from "next/font/google";

import "./site-four.css";

import DesignSwitch from "@/components/DesignSwitch";
import SiteFourHeader from "@/components/site-four/Header";
import SiteFourFooter from "@/components/site-four/Footer";

const condensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--s4-display",
});

const sans = Barlow({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--s4-sans",
});

export default function SiteFourLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={`${condensed.variable} ${sans.variable} site-four`}>
      <DesignSwitch current="four" />
      <SiteFourHeader />
      {children}
      <SiteFourFooter />
    </div>
  );
}
