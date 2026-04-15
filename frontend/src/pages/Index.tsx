import Navbar from "@/components/landing/Navbar";
import HeroSection from "@/components/landing/HeroSection";
import ProblemSolution from "@/components/landing/ProblemSolution";
import DictationNotepad from "@/components/landing/DictationNotepad";
import UseCases from "@/components/landing/UseCases";
import KeyAdvantages from "@/components/landing/KeyAdvantages";
import HealthTimeCost from "@/components/landing/HealthTimeCost";
import PrivacySecurity from "@/components/landing/PrivacySecurity";
import FinalCTA from "@/components/landing/FinalCTA";
import Footer from "@/components/landing/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <ProblemSolution />
      <DictationNotepad />
      <UseCases />
      <KeyAdvantages />
      <HealthTimeCost />
      <PrivacySecurity />
      <FinalCTA />
      <Footer />
    </div>
  );
};

export default Index;
