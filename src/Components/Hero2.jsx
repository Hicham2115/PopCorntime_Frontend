export default function Hero2() {
  return (
    <section className="bg-slate-900 min-h-screen flex items-center justify-center px-4 py-16">
      <div className="max-w-7xl mx-auto text-center">
        {/* Main Heading */}
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6">
          Nos Installations
        </h1>

        {/* Subtitle */}
        <p className="text-xl md:text-2xl text-gray-300 mb-16 max-w-4xl mx-auto">
          Explorez nos salles modernes conçues pour vous offrir un confort
          optimal
        </p>

        {/* Image Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {/* Cinema Audience */}
          <img
            src="https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c"
            alt="Cinema Audience"
            className="w-full h-full object-cover rounded-2xl aspect-square"
          />

          {/* Theater Seating */}
          <img
            src="https://images.unsplash.com/photo-1489599849927-2ee91cede3ba"
            alt="Theater Seating"
            className="w-full h-full object-cover rounded-2xl aspect-square"
          />

          {/* Digital Experience */}
          <img
            src="https://images.unsplash.com/photo-1615986201152-7686a4867f30"
            alt="Digital Experience"
            className="w-full h-full object-cover rounded-2xl aspect-square"
          />

          {/* Production */}
          <img
            src="https://images.unsplash.com/photo-1598899134739-24c46f58b8c0"
            alt="Production"
            className="w-full h-full object-cover rounded-2xl aspect-square"
          />
        </div>

        {/* Call to Action */}
        <div className="mt-16">
          <button className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-full text-lg font-semibold transition-colors duration-300 shadow-lg hover:shadow-xl">
            Découvrir Nos Installations
          </button>
        </div>
      </div>
    </section>
  );
}
