import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import CareerTimeline from "@/components/CareerTimeline";
import TrainingSection from "@/components/TrainingSection";
import CompetitionsSection from "@/components/CompetitionsSection";
import DocumentsSection from "@/components/DocumentsSection";
import FooterSection from "@/components/FooterSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <CareerTimeline />
      <TrainingSection />
      <CompetitionsSection />
      <DocumentsSection />
      <FooterSection />
    </div>
  );
};

export default Index;
