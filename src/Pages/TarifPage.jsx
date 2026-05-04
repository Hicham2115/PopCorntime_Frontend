import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";

function TarifPage() {
  const baseTariffs = [
    {
      title: "Matin",
      time: "De 11h00 à 12h30",
      price: "50DH",
    },
    {
      title: "Après-midi",
      time: "De 13h00 à 17h30",
      price: "60DH",
    },
    {
      title: "Soir",
      time: "De 18h00 à 22h45",
      price: "70DH",
    },
    {
      title: "Mercredi tarif unique",
      price: "50DH",
    },
    {
      title: "Tarif étudiant*",
      price: "50DH",
    },
    {
      title: "Tarif moins de 12 ans*",
      price: "45DH",
    },
  ];

  const techSurcharges = [
    {
      title: "Supplément 3D",
      price: "10DH",
    },
    {
      title: "Supplément 4D E-Motion",
      price: "50DH",
    },
    {
      title: "Lunettes 3D",
      price: "10DH",
    },
  ];

  return (
    <div className="bg-gradient-to-b from-gray-900 to-black min-h-screen text-white">
      <div className="py-12 px-6">
        <Navbar />
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-12 text-center">
            Tarifs
          </h1>
          <div className="bg-black/80 p-8 rounded-2xl shadow-lg">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div>
                <h2 className="text-2xl font-bold text-yellow-400 mb-6">
                  Tarifs de base
                </h2>
                <div className="space-y-4">
                  {baseTariffs.map((tariff, index) => (
                    <div
                      key={index}
                      className="flex justify-between items-center"
                    >
                      <div>
                        <p className="font-semibold">{tariff.title}</p>
                        {tariff.time && (
                          <p className="text-sm text-gray-400">{tariff.time}</p>
                        )}
                      </div>
                      <p className="font-bold text-lg">{tariff.price}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-yellow-400 mb-6">
                  Majoration technologique
                </h2>
                <div className="space-y-4">
                  {techSurcharges.map((surcharge, index) => (
                    <div
                      key={index}
                      className="flex justify-between items-center"
                    >
                      <p className="font-semibold">{surcharge.title}</p>
                      <p className="font-bold text-lg">{surcharge.price}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="mt-8 text-center text-gray-400 text-sm">
              <p>* Sur présentation d'un justificatif</p>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default TarifPage;
