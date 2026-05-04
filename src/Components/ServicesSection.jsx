import { Film, Users, Star, Clock } from 'lucide-react';

export default function ServicesSection() {
  const services = [
    {
      id: 1,
      icon: Film,
      title: "Projections 4K",
      description: "Profitez d'une qualité d'image inégalée avec nos projecteurs de dernière génération",
      bgGradient: "from-purple-600/20 to-blue-600/20",
      iconBg: "bg-purple-600"
    },
    {
      id: 2,
      icon: Users,
      title: "Espaces VIP",
      description: "Réservez nos salons privés pour vos événements spéciaux ou séances entre amis",
      bgGradient: "from-indigo-600/20 to-purple-600/20",
      iconBg: "bg-indigo-600"
    },
    {
      id: 3,
      icon: Star,
      title: "Programme fidélité",
      description: "Cumulez des points à chaque visite et obtenez des réductions exclusives",
      bgGradient: "from-purple-600/20 to-pink-600/20",
      iconBg: "bg-purple-600"
    },
    {
      id: 4,
      icon: Clock,
      title: "Séances nocturnes",
      description: "Découvrez nos marathons thématiques et avant-premières exceptionnelles",
      bgGradient: "from-blue-600/20 to-purple-600/20",
      iconBg: "bg-blue-600"
    }
  ];

  return (
    <div className="bg-gradient-to-b from-black via-gray-900 to-black py-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Nos Services
          </h2>
          <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            Découvrez tout ce que notre cinéma a à vous offrir pour une expérience 
            cinématographique exceptionnelle
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service) => {
            const IconComponent = service.icon;
            return (
              <div
                key={service.id}
                className="group relative overflow-hidden rounded-2xl border border-gray-700/50 hover:border-purple-500/50 transition-all duration-500 hover:transform hover:scale-105"
              >
                {/* Background gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${service.bgGradient} opacity-50 group-hover:opacity-70 transition-opacity duration-500`}></div>
                
                {/* Card content */}
                <div className="relative z-10 p-8 h-full flex flex-col">
                  {/* Icon */}
                  <div className="mb-6">
                    <div className={`w-16 h-16 ${service.iconBg} rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                      <IconComponent className="w-8 h-8 text-white" />
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-purple-300 transition-colors duration-300">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-300 leading-relaxed flex-grow group-hover:text-gray-200 transition-colors duration-300">
                    {service.description}
                  </p>

                  {/* Hover effect line */}
                  <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 to-blue-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
                </div>

                {/* Subtle glow effect */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-transparent to-blue-500/10 rounded-2xl"></div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom decorative elements */}
        <div className="mt-20 flex justify-center">
          <div className="flex space-x-2">
            <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse"></div>
            <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse delay-300"></div>
            <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse delay-700"></div>
          </div>
        </div>
      </div>
    </div>
  );
}