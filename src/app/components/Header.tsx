import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMenuOpen(false);
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-semibold text-sky-700">Empowering Education</h1>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <button onClick={() => scrollToSection("home")} className="text-gray-700 hover:text-sky-600 transition-colors">
              Home
            </button>
            <button onClick={() => scrollToSection("about")} className="text-gray-700 hover:text-sky-600 transition-colors">
              About
            </button>
            <button onClick={() => scrollToSection("services")} className="text-gray-700 hover:text-sky-600 transition-colors">
              Services
            </button>
            <button onClick={() => scrollToSection("testimonials")} className="text-gray-700 hover:text-sky-600 transition-colors">
              Testimonials
            </button>
            <button onClick={() => scrollToSection("contact")} className="text-gray-700 hover:text-sky-600 transition-colors">
              Contact
            </button>
            <Button onClick={() => scrollToSection("booking")} className="bg-sky-600 hover:bg-sky-700">
              Book Appointment
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 flex flex-col gap-4">
            <button onClick={() => scrollToSection("home")} className="text-gray-700 hover:text-sky-600 transition-colors text-left">
              Home
            </button>
            <button onClick={() => scrollToSection("about")} className="text-gray-700 hover:text-sky-600 transition-colors text-left">
              About
            </button>
            <button onClick={() => scrollToSection("services")} className="text-gray-700 hover:text-sky-600 transition-colors text-left">
              Services
            </button>
            <button onClick={() => scrollToSection("testimonials")} className="text-gray-700 hover:text-sky-600 transition-colors text-left">
              Testimonials
            </button>
            <button onClick={() => scrollToSection("contact")} className="text-gray-700 hover:text-sky-600 transition-colors text-left">
              Contact
            </button>
            <Button onClick={() => scrollToSection("booking")} className="bg-sky-600 hover:bg-sky-700 w-full">
              Book Appointment
            </Button>
          </nav>
        )}
      </div>
    </header>
  );
}
