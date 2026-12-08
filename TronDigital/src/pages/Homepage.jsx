import Hero from "../components/home/Hero";
import Stats from "../components/home/Stats";
import FeaturedWorks from "../components/home/FeaturedWorks";
import About from "../components/home/About";
import Technology from "../components/home/Technology";
import Services from "../components/home/Services";
import TronVolt from "../components/home/TronVolt";
import DigitalCrew from "../components/home/DigitalCrew";
import Beliefs from "../components/home/Beliefs";
import Principles from "../components/home/Principles";
import DigitalExperts from "../components/home/DigitalExperts";
import ControlFlow from "../components/home/ControlFlow";
import TechnologyEcosystem from "../components/home/TechnologyEcosystem";
import Insights from "../components/home/Insights";
import OurTeam from "../components/home/OurTeam";
import Brainstorm from "../components/home/Brainstorm";

function Homepage() {
  return (
    <div className="min-h-screen w-full bg-[#050505] px-6 text-white sm:px-10 lg:px-[6%]">
      <Hero />
      <Stats />
      <FeaturedWorks />
      <About />
      <Technology />
      <Services />
      <TronVolt />
      <DigitalCrew />
      <Beliefs />
      <Principles />
      <DigitalExperts />
      <ControlFlow />
      <TechnologyEcosystem />
      <Insights />
      <OurTeam />
      <Brainstorm />
    </div>
  );
}

export default Homepage;
