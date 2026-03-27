import { GraduationCap, Award, BookOpen, Brain } from "lucide-react";
import { Card, CardContent } from "./ui/card";

export function QualificationsSection() {
  const qualifications = [
    {
      icon: GraduationCap,
      title: "Master's in Special Education",
      description: "Advanced degree in Special Needs Education and Inclusive Learning",
      color: "text-sky-600",
      bgColor: "bg-sky-50"
    },
    {
      icon: Award,
      title: "Certified Teacher",
      description: "Licensed educator with state certification in special education",
      color: "text-emerald-600",
      bgColor: "bg-emerald-50"
    },
    {
      icon: Brain,
      title: "Child Psychology Training",
      description: "Specialized training in child development and behavioral psychology",
      color: "text-purple-600",
      bgColor: "bg-purple-50"
    },
    {
      icon: BookOpen,
      title: "IEP Specialist",
      description: "Certified in creating and implementing Individualized Education Programs",
      color: "text-amber-600",
      bgColor: "bg-amber-50"
    }
  ];

  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-white to-sky-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl mb-4 text-gray-900">Qualifications & Credentials</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Professionally trained and certified to provide the highest quality special education support
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {qualifications.map((qual, index) => (
            <Card key={index} className="border-0 shadow-md hover:shadow-xl transition-shadow">
              <CardContent className="p-6">
                <div className={`w-16 h-16 ${qual.bgColor} rounded-xl flex items-center justify-center mb-4`}>
                  <qual.icon className={`w-8 h-8 ${qual.color}`} />
                </div>
                <h3 className="text-lg mb-2 text-gray-900">{qual.title}</h3>
                <p className="text-sm text-gray-600">{qual.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
