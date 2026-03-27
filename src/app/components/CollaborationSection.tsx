import { Users, School, Stethoscope, Home, ArrowRight } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function CollaborationSection() {
  const collaborators = [
    { icon: Home, label: "Family", color: "text-sky-600", bgColor: "bg-sky-50" },
    { icon: School, label: "Schools", color: "text-emerald-600", bgColor: "bg-emerald-50" },
    { icon: Stethoscope, label: "Therapists", color: "text-purple-600", bgColor: "bg-purple-50" },
    { icon: Users, label: "Specialists", color: "text-amber-600", bgColor: "bg-amber-50" }
  ];

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl text-gray-900">Collaborative Approach</h2>
            <p className="text-lg text-gray-600">
              I believe in a holistic approach that brings together everyone involved in a child's development. 
              By working collaboratively with families, schools, therapists, and other professionals, we create 
              a unified support system that maximizes each child's potential.
            </p>
            
            <div className="bg-sky-50 border-l-4 border-sky-600 p-6 rounded-r-xl">
              <p className="text-gray-700 italic">
                "Together, we're stronger. When families, educators, and professionals work as a team, 
                children receive consistent, comprehensive support that truly makes a difference."
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-4">
              {collaborators.map((collab, index) => (
                <div key={index}>
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 ${collab.bgColor} rounded-full flex items-center justify-center`}>
                      <collab.icon className={`w-6 h-6 ${collab.color}`} />
                    </div>
                    <span className="text-gray-900">{collab.label}</span>
                  </div>
                  {index < collaborators.length - 1 && (
                    <ArrowRight className="w-5 h-5 text-gray-400 mx-auto mt-2 hidden sm:block" />
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="rounded-2xl overflow-hidden shadow-xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1758270705518-b61b40527e76?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbGFzc3Jvb20lMjBjb2xsYWJvcmF0aW9uJTIwdGVhbXdvcmt8ZW58MXx8fHwxNzc0MTgxNDI1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Collaborative teamwork in education"
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
