import { useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

export default function TestimonialsSection() {
  const testimonials = [
    {
      id: 1,
      text: "Le forfait cinéphile est incroyable ! Je viens plusieurs fois par semaine et l'ambiance est toujours parfaite. Le personnel est attentionné et les salles sont impeccables.",
      name: "Marie Dupont",
      status: "Membre Premium",
      avatar:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cHJvZmlsZXxlbnwwfHwwfHx8MA%3D%3D",
    },
    {
      id: 2,
      text: "Une expérience cinématographique exceptionnelle ! Les projections 4K sont d'une qualité remarquable et les espaces VIP offrent un confort incomparable pour nos soirées entre amis.",
      name: "Antoine Martin",
      status: "Client Fidèle",
      avatar:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    },
    {
      id: 3,
      text: "Les séances nocturnes sont fantastiques ! J'adore les marathons thématiques et les avant-premières exclusives. C'est devenu mon cinéma de référence à Casablanca.",
      name: "Fatima Benali",
      status: "Abonnée VIP",
      avatar:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  const currentTestimonial = testimonials[currentIndex];

  return (
    <div className="bg-gradient-to-b from-black via-gray-900 to-black py-20 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Ce que nos clients disent
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Les avis de nos clients sur leur expérience dans nos salles
          </p>
        </div>

        {/* Testimonial Card */}
        <div className="relative">
          <div className="bg-gradient-to-br from-gray-800/80 to-gray-900/80 backdrop-blur-sm rounded-3xl p-12 md:p-16 border border-gray-700/50 shadow-2xl">
            {/* Quote Icon */}
            <div className="flex justify-center mb-8">
              <div className="w-16 h-16 bg-yellow-500/20 rounded-full flex items-center justify-center">
                <Quote className="w-8 h-8 text-yellow-400" />
              </div>
            </div>

            {/* Testimonial Text */}
            <div className="text-center mb-12">
              <p className="text-2xl md:text-3xl text-white leading-relaxed font-light italic">
                "{currentTestimonial.text}"
              </p>
            </div>

            {/* Customer Info */}
            <div className="flex flex-col items-center">
              {/* Avatar */}
              <div className="relative mb-6">
                <div className="w-20 h-20 rounded-full border-4 border-yellow-500 overflow-hidden">
                  <img
                    src={currentTestimonial.avatar}
                    alt={currentTestimonial.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                {/* Glow effect */}
                <div className="absolute inset-0 w-20 h-20 rounded-full bg-yellow-500/20 blur-xl"></div>
              </div>

              {/* Name and Status */}
              <div className="text-center">
                <h3 className="text-2xl font-bold text-white mb-2">
                  {currentTestimonial.name}
                </h3>
                <p className="text-yellow-400 font-medium">
                  {currentTestimonial.status}
                </p>
              </div>
            </div>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevTestimonial}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-gray-800/80 hover:bg-gray-700 rounded-full flex items-center justify-center text-white transition-all duration-300 hover:scale-110"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={nextTestimonial}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-gray-800/80 hover:bg-gray-700 rounded-full flex items-center justify-center text-white transition-all duration-300 hover:scale-110"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        {/* Pagination Dots */}
        <div className="flex justify-center mt-12 space-x-3">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentIndex
                  ? "bg-yellow-500 scale-125"
                  : "bg-gray-600 hover:bg-gray-500"
              }`}
            />
          ))}
        </div>

        {/* Background Decorative Elements */}
        <div className="absolute top-20 left-10 w-32 h-32 bg-purple-600/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-blue-600/10 rounded-full blur-3xl"></div>
      </div>
    </div>
  );
}
