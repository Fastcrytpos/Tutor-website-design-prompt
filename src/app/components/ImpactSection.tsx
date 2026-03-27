import { TrendingUp, Smile, Zap, Heart, Users } from "lucide-react";

export function ImpactSection() {
  const impacts = [
    {
      icon: TrendingUp,
      title: "Improved Academic Engagement",
      description: "Students show increased participation and achievement",
      color: "text-sky-600",
      bgColor: "bg-sky-50"
    },
    {
      icon: Smile,
      title: "Reduced Behavioral Challenges",
      description: "Positive behavior strategies lead to better outcomes",
      color: "text-emerald-600",
      bgColor: "bg-emerald-50"
    },
    {
      icon: Zap,
      title: "Increased Independence",
      description: "Students develop self-advocacy and life skills",
      color: "text-purple-600",
      bgColor: "bg-purple-50"
    },
    {
      icon: Heart,
      title: "Stronger Emotional Well-being",
      description: "Confidence and self-esteem grow with support",
      color: "text-rose-600",
      bgColor: "bg-rose-50"
    },
    {
      icon: Users,
      title: "Better Home & School Integration",
      description: "Seamless collaboration between all environments",
      color: "text-amber-600",
      bgColor: "bg-amber-50"
    }
  ];

  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-sky-50 to-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl mb-4 text-gray-900">Impact & Results</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Real outcomes that make a difference in children's lives
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
          {impacts.map((impact, index) => (
            <div
              key={index}
              className="flex flex-col items-center text-center p-6 bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow"
            >
              <div className={`w-16 h-16 ${impact.bgColor} rounded-full flex items-center justify-center mb-4`}>
                <impact.icon className={`w-8 h-8 ${impact.color}`} />
              </div>
              <h3 className="text-base mb-2 text-gray-900">{impact.title}</h3>
              <p className="text-sm text-gray-600">{impact.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
