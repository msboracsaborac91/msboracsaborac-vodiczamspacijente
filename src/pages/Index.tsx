import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import StatisticsSection from "@/components/StatisticsSection";
import SymptomsSection from "@/components/SymptomsSection";
import ExercisesSection from "@/components/ExercisesSection";
import ClinicalStudiesSection from "@/components/ClinicalStudiesSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <StatisticsSection />
        <SymptomsSection />
        <ExercisesSection />
        <ClinicalStudiesSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
