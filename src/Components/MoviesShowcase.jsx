import { useEffect, useState } from "react";
import { Calendar, Star } from "lucide-react";
import axios from "axios";
import { Link } from "react-router-dom";

export default function MoviesShowcase() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    const TOKEN =
      "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJlMGMyYzJiMDViMjM3YjA2MTY0MTgxNDM0YTI4Mjg5NSIsIm5iZiI6MTcyODIxOTYzOS43NjcsInN1YiI6IjY3MDI4OWY3MTU5MmVmMWJhOTg1OGFlNiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.uymJxac4lP_TmRsjv4RCsWMO0SPYhqlMhQJLKKriEH8";
    const BASE_URL = "https://api.themoviedb.org/3";
    axios
      .get(`${BASE_URL}/movie/popular?language=fr-FR&page=1`, {
        headers: {
          Authorization: `Bearer ${TOKEN}`,
          accept: "application/json",
        },
      })
      .then((res) => {
        if (res.data.results && res.data.results.length > 0) {
          setMovies(res.data.results.slice(0, 10));
        }
      })
      .catch((err) => {
        console.error("Failed to fetch movies:", err);
      });
  }, []);

  return (
    <div className="bg-gradient-to-b from-gray-900 to-black min-h-screen py-12 px-6">
      {/* Header */}
      <div className="max-w-7xl mx-auto flex items-center justify-between mb-12">
        <h2 className="text-4xl md:text-5xl font-bold text-white">
          À l'affiche
        </h2>
        <Link to="/films">
          <button className="flex items-center bg-yellow-500 hover:bg-yellow-600 text-black px-6 py-3 rounded-lg font-medium transition-colors">
            <Calendar className="w-5 h-5 mr-2" />
            Voir les horaires
          </button>
        </Link>
      </div>

      {/* Movies Grid */}
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {movies.map((movie) => (
            <Link to={`/movie/${movie.id}`} key={movie.id}>
              <div className="group relative overflow-hidden rounded-2xl cursor-pointer transform hover:scale-105 transition-all duration-300 hover:shadow-2xl h-full">
                {/* Movie Poster Container */}
                <div className="aspect-[3/4] relative overflow-hidden bg-gray-800">
                  {/* Movie Poster Image */}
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

                  {/* Rating Badge */}
                  <div className="absolute top-4 right-4 flex items-center bg-yellow-500 px-2 py-1 rounded-lg">
                    <Star className="w-3 h-3 text-black mr-1 fill-current" />
                    <span className="text-black font-bold text-sm">
                      {movie.vote_average}
                    </span>
                  </div>

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="text-center">
                      <button className="bg-yellow-500 hover:bg-yellow-600 text-black px-6 py-2 rounded-lg font-medium transition-colors">
                        Voir plus
                      </button>
                    </div>
                  </div>
                </div>

                {/* Movie Title */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black via-black/80 to-transparent p-4">
                  <h3 className="text-white font-bold text-lg leading-tight group-hover:text-yellow-400 transition-colors">
                    {movie.title}
                  </h3>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Bottom spacing */}
      <div className="h-20"></div>
    </div>
  );
}
