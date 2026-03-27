import { ClipboardCheck, FileText, Home, School, Brain, Heart } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";

export function ServicesSection() {
  const services = [
    {
      icon: ClipboardCheck,
      title: "Assessment & Evaluation",
      description: "Comprehensive assessment working with professionals to identify learning difficulties and create tailored support plans.",
      color: "text-sky-600",
      bgColor: "bg-sky-50"
    },
    {
      icon: FileText,
      title: "Individualized Education Programs (IEP)",
      description: "Custom-designed learning plans that address each child's unique strengths, challenges, and educational goals.",
      color: "text-emerald-600",
      bgColor: "bg-emerald-50"
    },
    {
      icon: Home,
      title: "In-Home Tuition",
      description: "Personalized one-on-one support in the comfort of your home, creating a safe and familiar learning environment.",
      color: "text-purple-600",
      bgColor: "bg-purple-50"
    },
    {
      icon: School,
      title: "School Placement Support",
      description: "Expert guidance to help parents find the most suitable educational settings for their child's specific needs.",
      color: "text-amber-600",
      bgColor: "bg-amber-50"
    },
    {
      icon: Brain,
      title: "Behavioral & Academic Support",
      description: "Structured learning environments that promote positive behavior and academic achievement through evidence-based strategies.",
      color: "text-rose-600",
      bgColor: "bg-rose-50"
    },
    {
      icon: Heart,
      title: "Social & Emotional Development",
      description: "Building confidence, self-esteem, and social skills to help children engage meaningfully with peers and their community.",
      color: "text-indigo-600",
      bgColor: "bg-indigo-50"
    }
  ];

  return (
    <section id="services" className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl mb-4 text-gray-900">My Services</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Comprehensive support services designed to meet the unique needs of every learner
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <Card key={index} className="border border-gray-200 hover:border-sky-300 hover:shadow-lg transition-all">
              <CardHeader>
                <div className={`w-14 h-14 ${service.bgColor} rounded-xl flex items-center justify-center mb-4`}>
                  <service.icon className={`w-7 h-7 ${service.color}`} />
                </div>
                <CardTitle className="text-xl text-gray-900">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
