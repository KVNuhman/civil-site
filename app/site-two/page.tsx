import SiteTwoHero from "@/components/site-two/Hero";
import SiteTwoAbout from "@/components/site-two/About";
import SiteTwoServices from "@/components/site-two/Services";
import SiteTwoProjects from "@/components/site-two/Projects";
import SiteTwoCareers from "@/components/site-two/Careers";

export default function SiteTwoHome() {
  return (
    <main>
      <SiteTwoHero />
      <SiteTwoAbout />
      <SiteTwoServices />
      <SiteTwoProjects />
      <SiteTwoCareers />
    </main>
  );
}
