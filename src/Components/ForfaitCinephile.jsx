import { Sparkles } from "lucide-react";

export default function ForfaitCinephile() {
  return (
    <div className="bg-gradient-to-b from-gray-900 to-black py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="bg-gradient-to-r from-gray-800 to-gray-700 rounded-3xl overflow-hidden shadow-2xl border border-gray-600/50">
          <div className="flex flex-col lg:flex-row items-center">
            {/* Left Content */}
            <div className="flex-1 p-12 lg:p-16">
              {/* Special Offer Badge */}
              <div className="inline-flex items-center bg-yellow-500/20 border border-yellow-500/30 rounded-full px-4 py-2 mb-8">
                <Sparkles className="w-4 h-4 text-yellow-400 mr-2" />
                <span className="text-yellow-400 font-medium text-sm">
                  Offre Spéciale
                </span>
              </div>

              {/* Title */}
              <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
                Forfait Cinéphile
              </h2>

              {/* Description */}
              <p className="text-xl text-gray-300 mb-8 leading-relaxed max-w-lg">
                Profitez de films illimités avec notre forfait mensuel à prix
                réduit. Incluant des avant-premières exclusives et des
                réductions sur les snacks.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="bg-yellow-500 hover:bg-yellow-600 text-black px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 hover:transform hover:scale-105 hover:shadow-lg">
                  S'abonner maintenant
                </button>
                <button className="bg-transparent border-2 border-gray-500 hover:border-yellow-500 text-white hover:text-yellow-400 px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300">
                  En savoir plus
                </button>
              </div>
            </div>

            {/* Right Image */}
            <div className="flex-1 relative h-80 lg:h-96 w-full lg:w-auto">
              {/* Popcorn Kernels */}
              <div className="absolute inset-0">
                <img
                  src="https://images.unsplash.com/photo-1585647347483-22b66260dfff"
                  alt=""
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
