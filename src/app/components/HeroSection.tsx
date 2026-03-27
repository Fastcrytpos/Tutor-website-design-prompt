import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function HeroSection() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="bg-gradient-to-b from-sky-50 to-white py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h1 className="text-4xl md:text-5xl leading-tight text-gray-900">
              Empowering Every Child to Learn, Grow, and Thrive
            </h1>
            <p className="text-lg text-gray-600">
              Supporting children with diverse learning needs through personalized education programs
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                onClick={() => scrollToSection("booking")}
                className="bg-sky-600 hover:bg-sky-700 text-lg py-6"
              >
                Book Appointment
              </Button>
              <Button
                onClick={() => scrollToSection("services")}
                variant="outline"
                className="border-sky-600 text-sky-600 hover:bg-sky-50 text-lg py-6"
              >
                View Services
              </Button>
            </div>
          </div>
          <div className="relative">
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1758612898464-06a3fec97767?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWFjaGVyJTIwY2hpbGQlMjBsZWFybmluZyUyMHN1cHBvcnR8ZW58MXx8fHwxNzc0MTgxNDIzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Teacher supporting child in learning environment"
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
