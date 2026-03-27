import { Toaster } from "./components/ui/sonner";
import { Header } from "./components/Header";
import { HeroSection } from "./components/HeroSection";
import { AboutSection } from "./components/AboutSection";
import { QualificationsSection } from "./components/QualificationsSection";
import { ServicesSection } from "./components/ServicesSection";
import { ImpactSection } from "./components/ImpactSection";
import { TestimonialsSection } from "./components/TestimonialsSection";
import { BookingSection } from "./components/BookingSection";
import { CollaborationSection } from "./components/CollaborationSection";
import { ContactSection } from "./components/ContactSection";
import { Footer } from "./components/Footer";
import { Button } from "./components/ui/button";
import { CalendarDays } from "lucide-react";
import { useState, useEffect } from "react";

export default function App() {
  const [showFloatingButton, setShowFloatingButton] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowFloatingButton(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToBooking = () => {
    const element = document.getElementById("booking");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <HeroSection />
      <AboutSection />
      <QualificationsSection />
      <ServicesSection />
      <ImpactSection />
      <TestimonialsSection />
      <BookingSection />
      <CollaborationSection />
      <ContactSection />
      <Footer />
      
      {/* Floating Book Appointment Button */}
      {showFloatingButton && (
        <Button
          onClick={scrollToBooking}
          className="fixed bottom-6 right-6 bg-sky-600 hover:bg-sky-700 shadow-lg rounded-full px-6 py-6 z-40 flex items-center gap-2"
        >
          <CalendarDays className="w-5 h-5" />
          <span className="hidden sm:inline">Book Appointment</span>
        </Button>
      )}

      <Toaster position="top-right" />
    </div>
  );
}
