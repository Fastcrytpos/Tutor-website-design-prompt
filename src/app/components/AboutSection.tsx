import { Heart, Users, Award } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function AboutSection() {
  return (
    <section id="about" className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="rounded-2xl overflow-hidden shadow-xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1758685848006-1bc450061624?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBlZHVjYXRvciUyMHBvcnRyYWl0JTIwd29tYW58ZW58MXx8fHwxNzc0MTgxNDI0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Professional special needs educator"
                className="w-full h-auto"
              />
            </div>
          </div>
          
          <div className="space-y-6">
            <div>
              <h2 className="text-3xl md:text-4xl mb-4 text-gray-900">About Me</h2>
              <p className="text-lg text-gray-600 mb-4">
                I am an experienced Special Needs Educator dedicated to working with children who face learning difficulties. My approach is rooted in compassion, patience, and individualized support.
              </p>
              <p className="text-lg text-gray-600">
                Every child deserves an education tailored to their unique needs. I work closely with families, schools, and professionals to create supportive learning environments where children can flourish.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4">
              <div className="flex flex-col items-center text-center p-4 bg-sky-50 rounded-xl">
                <Heart className="w-8 h-8 text-sky-600 mb-2" />
                <div className="font-semibold text-gray-900">Compassion</div>
                <div className="text-sm text-gray-600 mt-1">Every child matters</div>
              </div>
              <div className="flex flex-col items-center text-center p-4 bg-emerald-50 rounded-xl">
                <Users className="w-8 h-8 text-emerald-600 mb-2" />
                <div className="font-semibold text-gray-900">Patience</div>
                <div className="text-sm text-gray-600 mt-1">Growth takes time</div>
              </div>
              <div className="flex flex-col items-center text-center p-4 bg-amber-50 rounded-xl">
                <Award className="w-8 h-8 text-amber-600 mb-2" />
                <div className="font-semibold text-gray-900">Individual Support</div>
                <div className="text-sm text-gray-600 mt-1">Tailored approaches</div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6 pt-4">
              <div className="text-center p-6 bg-gradient-to-br from-sky-100 to-sky-50 rounded-xl">
                <div className="text-4xl text-sky-700 mb-2">15+</div>
                <div className="text-sm text-gray-700">Years Experience</div>
              </div>
              <div className="text-center p-6 bg-gradient-to-br from-emerald-100 to-emerald-50 rounded-xl">
                <div className="text-4xl text-emerald-700 mb-2">500+</div>
                <div className="text-sm text-gray-700">Students Supported</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
