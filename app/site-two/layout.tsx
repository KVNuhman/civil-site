import { Outfit } from "next/font/google";

import "./site-two.css";

import DesignSwitch from "@/components/DesignSwitch";
import SiteTwoHeader from "@/components/site-two/Header";
import SiteTwoFooter from "@/components/site-two/Footer";

const sans = Outfit({
  subsets: ["latin"],
  variable: "--s2-sans",
});

export default function SiteTwoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={`${sans.variable} site-two`}>
      <DesignSwitch current="two" />
      <SiteTwoHeader />
      {children}
      <SiteTwoFooter />
    </div>
  );
}
