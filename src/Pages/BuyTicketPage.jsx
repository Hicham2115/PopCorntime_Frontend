import { useState } from "react";
import { useNowPlayingMovies, useMovieShowtimes } from "../hooks/useMovies";
import { PayPalButtons } from "@paypal/react-paypal-js";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";

const BuyTicketPage = () => {
  const { movies = [] } = useNowPlayingMovies();
  const [selectedMovieId, setSelectedMovieId] = useState(null);
  const { showtimes = [] } = useMovieShowtimes(selectedMovieId || 0);
  const [selectedShowtime, setSelectedShowtime] = useState(null);
  const [success, setSuccess] = useState(false);

  return (
    <div className="bg-gradient-to-b from-gray-900 to-black text-white">
      <div className="py-12 px-6">
        <Navbar />
        <div className="container mx-auto py-16 min-h-[60vh]">
          <h1 className="text-3xl font-bold mb-8 text-center text-cinema-gold">
            Acheter un billet
          </h1>
          <div className="max-w-xl mx-auto bg-cinema-dark/80 p-8 rounded-lg shadow-lg">
            <div className="mb-6">
              <label className="block text-white font-semibold mb-2">
                Choisissez un film :
              </label>
              <select
                className="w-full rounded px-4 py-2 bg-black text-white border border-cinema-gold"
                value={selectedMovieId || ""}
                onChange={(e) => {
                  setSelectedMovieId(Number(e.target.value));
                  setSelectedShowtime(null);
                  setSuccess(false);
                }}
              >
                <option value="">-- Sélectionner --</option>
                {movies.map((movie) => (
                  <option key={movie.id} value={movie.id}>
                    {movie.title}
                  </option>
                ))}
              </select>
            </div>
            {selectedMovieId && (
              <div className="mb-6">
                <label className="block text-white font-semibold mb-2">
                  Choisissez une séance :
                </label>
                <select
                  className="w-full rounded px-4 py-2 bg-black text-white border border-cinema-gold"
                  value={selectedShowtime?.id || ""}
                  onChange={(e) => {
                    const st = showtimes.find((s) => s.id === e.target.value);
                    setSelectedShowtime(st);
                    setSuccess(false);
                  }}
                >
                  <option value="">-- Sélectionner --</option>
                  {showtimes.map((st) => (
                    <option key={st.id} value={st.id}>
                      {st.date} à {st.time}
                    </option>
                  ))}
                </select>
              </div>
            )}
            {selectedShowtime && !success && (
              <div className="mb-6 text-center">
                <div className="mb-4 text-white">
                  Prix du billet :{" "}
                  <span className="text-cinema-gold font-bold text-lg">
                    12.99 EUR
                  </span>
                </div>
                <PayPalButtons
                  style={{ layout: "horizontal", color: "gold" }}
                  createOrder={(data, actions) => {
                    return actions.order.create({
                      purchase_units: [
                        { amount: { value: "12.99", currency_code: "EUR" } },
                      ],
                    });
                  }}
                  onApprove={(_, actions) => {
                    return actions.order.capture().then(() => {
                      setSuccess(true);
                    });
                  }}
                  onError={(err) => {
                    console.error("PayPal Checkout onError", err);
                  }}
                />
              </div>
            )}
            {success && (
              <div className="mt-4 text-center text-green-400 font-bold text-xl">
                Paiement réussi ! Votre billet est réservé.
              </div>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default BuyTicketPage;
 