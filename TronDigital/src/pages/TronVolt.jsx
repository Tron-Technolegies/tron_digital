import VoltHero from "../components/tronvolt/VoltHero";
import VoltBenefits from "../components/tronvolt/VoltBenefits";
import DigitalMarketing from "../components/tronvolt/DigitalMarketing";
import MarketingServices from "../components/tronvolt/MarketingServices";
import VoltCTA from "../components/tronvolt/VoltCTA";
import VoltFeatures from "../components/tronvolt/VoltFeatures";
import ContactCTA from "../components/tronvolt/ContactCTA";
import Footer from "../components/Footer";

export default function TronVolt() {
  return (
    <div className="min-h-screen w-full bg-[#050505]">
      <VoltHero />
      <VoltBenefits />
      <DigitalMarketing />
      <MarketingServices />
      <VoltCTA />
      <VoltFeatures />
      <ContactCTA />
    </div>
  );
}
