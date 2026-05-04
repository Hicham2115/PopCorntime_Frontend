import { useEffect, useState } from "react";
import axios from "axios";
import { Star } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";

function ComingSoon() {
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    const TOKEN =
      "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJlMGMyYzJiMDViMjM3YjA2MTY0MTgxNDM0YTI4Mjg5NSIsIm5iZiI6MTcyODIxOTYzOS43NjcsInN1YiI6IjY3MDI4OWY3MTU5MmVmMWJhOTg1OGFlNiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.uymJxac4lP_TmRsjv4RCsWMO0SPYhqlMhQJLKKriEH8";
    const BASE_URL = "https://api.themoviedb.org/3";
    axios
      .get(`${BASE_URL}/movie/upcoming?language=fr-FR&page=${page}`, {
        headers: {
          Authorization: `Bearer ${TOKEN}`,
          accept: "application/json",
        },
      })
      .then((res) => {
        if (res.data.results) {
          setMovies(res.data.results);
          setTotalPages(res.data.total_pages);
        }
      })
      .catch((err) => {
        console.error("Failed to fetch movies:", err);
      });
  }, [page]);

  const handleNextPage = () => {
    if (page < totalPages) {
      setPage(page + 1);
    }
  };

  const handlePrevPage = () => {
    if (page > 1) {
      setPage(page - 1);
    }
  };

  return (
    <div className="bg-gradient-to-b from-gray-900 to-black min-h-screen text-white">
      <div className="py-12 px-6">
        <Navbar />
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-12 text-center">
            À venir
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {movies.map((movie) => (
              <Link to={`/movie/${movie.id}`} key={movie.id}>
                <div className="group relative overflow-hidden rounded-2xl cursor-pointer transform hover:scale-105 transition-all duration-300 hover:shadow-2xl h-full">
                  <div className="aspect-[3/4] relative overflow-hidden bg-gray-800">
                    {movie.poster_path ? (
                      <img
                        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                        alt={movie.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-white bg-gray-700">
                        Pas d'image
                      </div>
                    )}
                    <div className="absolute top-4 right-4 flex items-center bg-yellow-500 px-2 py-1 rounded-lg">
                      <Star className="w-3 h-3 text-black mr-1 fill-current" />
                      <span className="text-black font-bold text-sm">
                        {movie.vote_average.toFixed(1)}
                      </span>
                    </div>
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <div className="text-center">
                        <button className="bg-yellow-500 hover:bg-yellow-600 text-black px-6 py-2 rounded-lg font-medium transition-colors">
                          Voir plus
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black via-black/80 to-transparent p-4">
                    <h3 className="text-white font-bold text-lg leading-tight group-hover:text-yellow-400 transition-colors">
                      {movie.title}
                    </h3>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          <div className="flex justify-center items-center mt-12 space-x-4">
            <button
              onClick={handlePrevPage}
              disabled={page === 1}
              className="px-6 py-3 bg-yellow-500 hover:bg-yellow-600 text-black font-semibold rounded-lg transition-colors duration-300 disabled:bg-gray-500 disabled:cursor-not-allowed"
            >
              Précédent
            </button>
            <span className="text-white text-lg">
              Page {page} sur {totalPages}
            </span>
            <button
              onClick={handleNextPage}
              disabled={page === totalPages}
              className="px-6 py-3 bg-yellow-500 hover:bg-yellow-600 text-black font-semibold rounded-lg transition-colors duration-300 disabled:bg-gray-500 disabled:cursor-not-allowed"
            >
              Suivant
            </button>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default ComingSoon;
