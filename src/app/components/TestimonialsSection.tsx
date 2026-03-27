import { useRef } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Card, CardContent } from "./ui/card";
import { Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "./ui/button";

export function TestimonialsSection() {
  const sliderRef = useRef<Slider>(null);

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Parent of 8-year-old",
      text: "My child has improved both academically and socially thanks to her support. She truly understands the unique needs of each child and creates a nurturing environment where they can thrive.",
      rating: 5
    },
    {
      name: "Michael Chen",
      role: "Father of 10-year-old",
      text: "The individualized approach has been transformative. Our son now looks forward to his learning sessions and has gained so much confidence. We couldn't be more grateful.",
      rating: 5
    },
    {
      name: "Emma Williams",
      role: "Parent of 7-year-old",
      text: "Finding the right support for our daughter was challenging until we met her. The patience, expertise, and genuine care she shows has made all the difference in our daughter's educational journey.",
      rating: 5
    },
    {
      name: "David Martinez",
      role: "Parent of 9-year-old",
      text: "The collaborative approach with our child's school has been invaluable. Communication is excellent, and we see consistent progress in both behavior and learning.",
      rating: 5
    },
    {
      name: "Lisa Anderson",
      role: "Mother of 11-year-old",
      text: "Our son's emotional well-being has improved dramatically. He's more independent, more confident, and actually enjoys learning now. This has been life-changing for our entire family.",
      rating: 5
    }
  ];

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
    arrows: false,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
        }
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 1,
        }
      }
    ]
  };

  return (
    <section id="testimonials" className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl mb-4 text-gray-900">What Families Say</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Hear from the parents and caregivers who have experienced the difference
          </p>
        </div>

        <div className="relative">
          <Slider ref={sliderRef} {...settings}>
            {testimonials.map((testimonial, index) => (
              <div key={index} className="px-3">
                <Card className="border border-gray-200 h-full">
                  <CardContent className="p-6">
                    <Quote className="w-10 h-10 text-sky-200 mb-4" />
                    <p className="text-gray-700 mb-6 italic">"{testimonial.text}"</p>
                    <div className="border-t pt-4">
                      <div className="text-gray-900">{testimonial.name}</div>
                      <div className="text-sm text-gray-600">{testimonial.role}</div>
                      <div className="flex gap-1 mt-2">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <span key={i} className="text-amber-400">★</span>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </Slider>

          {/* Custom Navigation Buttons */}
          <div className="flex justify-center gap-4 mt-8">
            <Button
              variant="outline"
              size="icon"
              onClick={() => sliderRef.current?.slickPrev()}
              className="rounded-full"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={() => sliderRef.current?.slickNext()}
              className="rounded-full"
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
