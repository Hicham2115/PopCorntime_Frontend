import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { Star, Play } from "lucide-react";
import { Film } from "lucide-react";
import { Search, ChevronLeft, ChevronRight } from "lucide-react";
import { SignInButton, UserButton, useUser } from "@clerk/clerk-react";
import {
  isAuthenticated,
  getCurrentUser,
  logout,
  handleClerkSignIn,
  handleClerkSignOut,
} from "../utils/auth";

const TOKEN =
  "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJlMGMyYzJiMDViMjM3YjA2MTY0MTgxNDM0YTI4Mjg5NSIsIm5iZiI6MTcyODIxOTYzOS43NjcsInN1YiI6IjY3MDI4OWY3MTU5MmVmMWJhOTg1OGFlNiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.uymJxac4lP_TmRsjv4RCsWMO0SPYhqlMhQJLKKriEH8";
const BASE_URL = "https://api.themoviedb.org/3";
const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/";

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    Authorization: `Bearer ${TOKEN}`,
    "Content-Type": "application/json;charset=utf-8",
  },
});

function DetailsMoovie() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [cast, setCast] = useState([]);
  const [similar, setSimilar] = useState([]);
  const [trailer, setTrailer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [showtimes] = useState(() => {
    const times = ["10:00", "13:00", "16:00", "19:00"];
    const generatedShowtimes = [];
    const today = new Date();
    const options = { weekday: "short", day: "numeric", month: "long" };
    const formatter = new Intl.DateTimeFormat("fr-FR", options);

    for (let i = 0; i < 3; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      const formattedDate = formatter.format(date);

      for (const time of times) {
        generatedShowtimes.push({ date: formattedDate, time });
      }
    }
    return generatedShowtimes;
  });

  useEffect(() => {
    const fetchMovieData = async () => {
      setLoading(true);
      setError(null);
      try {
        const moviePromise = api.get(`/movie/${id}?language=fr-FR`);
        const creditsPromise = api.get(`/movie/${id}/credits?language=fr-FR`);
        const similarPromise = api.get(`/movie/${id}/similar?language=fr-FR`);
        const videosPromise = api.get(`/movie/${id}/videos?language=fr-FR`);

        const [movieRes, creditsRes, similarRes, videosRes] = await Promise.all(
          [moviePromise, creditsPromise, similarPromise, videosPromise]
        );

        setMovie(movieRes.data);
        setCast(creditsRes.data.cast.slice(0, 10));
        setSimilar(similarRes.data.results.slice(0, 10));

        const trailer = videosRes.data.results.find(
          (video) => video.type === "Trailer" && video.site === "YouTube"
        );
        setTrailer(trailer);
      } catch (err) {
        setError("Failed to fetch movie details.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchMovieData();
  }, [id]);
  const { isSignedIn: isClerkSignedIn, user: clerkUser } = useUser();
  const [laravelUser, setLaravelUser] = useState(null);
  const [isLaravelSignedIn, setIsLaravelSignedIn] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const checkLaravelAuth = () => {
      const authenticated = isAuthenticated();
      const currentUser = getCurrentUser();
      setIsLaravelSignedIn(authenticated);
      setLaravelUser(currentUser);
    };

    checkLaravelAuth();
    // Listen for storage changes (when user logs in/out in another tab)
    window.addEventListener("storage", checkLaravelAuth);

    return () => window.removeEventListener("storage", checkLaravelAuth);
  }, []);

  // Handle Clerk sign in
  useEffect(() => {
    if (isClerkSignedIn && clerkUser) {
      handleClerkSignIn(clerkUser);
      setIsLaravelSignedIn(false);
      setLaravelUser(null);
    }
  }, [isClerkSignedIn, clerkUser]);

  // Handle Clerk sign out
  useEffect(() => {
    if (!isClerkSignedIn) {
      handleClerkSignOut();
    }
  }, [isClerkSignedIn]);

  const handleLaravelLogout = async () => {
    try {
      await logout();
      setIsLaravelSignedIn(false);
      setLaravelUser(null);
      navigate("/");
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  // Determine which authentication is active
  const isSignedIn = isClerkSignedIn || isLaravelSignedIn;
  const currentUser = isClerkSignedIn ? clerkUser : laravelUser;
  const authType = isClerkSignedIn ? "clerk" : "laravel";

  if (loading) {
    return (
      <div className="bg-gray-900 text-white min-h-screen flex items-center justify-center">
        <p className="text-2xl">Chargement...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-gray-900 text-white min-h-screen flex items-center justify-center">
        <p className="text-2xl text-red-500">{error}</p>
      </div>
    );
  }

  return (
    <div className="bg-gray-900 text-white">
      {/* Navigation Header */}
      <nav className="relative z-10 flex items-center justify-between p-6">
        <div className="flex items-center space-x-2">
          <Film className="text-cinema-gold h-5 w-5" />
          <span className="text-white text-xl font-bold">Popcorn Time</span>
        </div>

        <div className="hidden md:flex items-center space-x-8 text-white">
          <Link to="/" className="hover:text-yellow-400 transition-colors">
            Accueil
          </Link>
          <Link to="/films" className="hover:text-yellow-400 transition-colors">
            Films
          </Link>
          <Link
            to="/coming-soon"
            className="hover:text-yellow-400 transition-colors"
          >
            À venir
          </Link>
          <Link
            to="/pricing"
            className="hover:text-yellow-400 transition-colors"
          >
            Tarifs
          </Link>
        </div>

        <div className="flex items-center space-x-4">
          {isSignedIn ? (
            <div className="flex items-center space-x-4">
              <div className="text-white text-sm">
                Bonjour,{" "}
                {authType === "clerk"
                  ? currentUser?.firstName ||
                    currentUser?.fullName?.split(" ")[0] ||
                    "Utilisateur"
                  : currentUser?.first_name || "Utilisateur"}
              </div>
              {authType === "clerk" ? (
                <UserButton
                  appearance={{
                    elements: {
                      avatarBox: "w-10 h-10",
                    },
                  }}
                />
              ) : (
                <button
                  onClick={handleLaravelLogout}
                  className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-lg transition-colors"
                >
                  Déconnexion
                </button>
              )}
              <Link to="/buy-ticket">
                <button className="bg-yellow-500 hover:bg-yellow-600 text-black px-4 py-2 rounded-lg font-medium transition-colors">
                  Acheter un billet
                </button>
              </Link>
            </div>
          ) : (
            <div className="flex items-center space-x-4">
              <SignInButton mode="modal">
                <button className="bg-yellow-600 hover:bg-yellow-700 text-white px-4 py-2 rounded-lg transition-colors">
                  Inscription Google
                </button>
              </SignInButton>
              <Link to="/sign-up">
                <button className="bg-yellow-600 hover:bg-yellow-700 text-white px-4 py-2 rounded-lg transition-colors">
                  Inscription
                </button>
              </Link>
            </div>
          )}
        </div>
      </nav>
      {/* Movie Backdrop and Main Info */}
      <div
        className="relative h-[60vh] md:h-[80vh] bg-cover bg-center"
        style={{
          backgroundImage: `url(${IMAGE_BASE_URL}original${movie.backdrop_path})`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent"></div>
        <div className="relative z-10 flex flex-col justify-end h-full p-6 md:p-12">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">{movie.title}</h1>
          <div className="flex items-center space-x-4 mb-4">
            <div className="flex items-center">
              <Star className="w-5 h-5 text-yellow-400 mr-1 fill-current" />
              <span className="font-bold">{movie.vote_average.toFixed(1)}</span>
            </div>
            <span>{movie.release_date.substring(0, 4)}</span>
            <span>{movie.runtime} minutes</span>
          </div>
          <p className="max-w-3xl text-lg mb-6 line-clamp-5">
            {movie.overview}
          </p>

          {trailer && (
            <a
              href={`https://www.youtube.com/watch?v=${trailer.key}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center bg-yellow-500 hover:bg-yellow-600 text-black px-8 py-3 rounded-lg font-medium transition-colors w-max"
            >
              <Play className="w-5 h-5 mr-2" />
              Voir la bande-annonce
            </a>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-12">
        {/* Cast */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6">Distribution</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {cast.map((actor) => (
              <div key={actor.cast_id} className="text-center">
                <img
                  src={
                    actor.profile_path
                      ? `${IMAGE_BASE_URL}w185${actor.profile_path}`
                      : "https://via.placeholder.com/185x278.png?text=No+Image"
                  }
                  alt={actor.name}
                  className="w-24 h-36 object-cover rounded-lg mb-2 mx-auto"
                />
                <h3 className="font-semibold text-sm">{actor.name}</h3>
                <p className="text-gray-400 text-xs">{actor.character}</p>
              </div>
            ))}
          </div>
        </section>
        {/* Showtimes Section */}
        <section className="my-8">
          <h2 className="text-3xl font-serif mb-4">Séances</h2>
          <div className="bg-slate-800/20 p-6 rounded-lg border border-slate-700">
            <h3 className="text-yellow-400 font-bold mb-4">
              Toutes les séances à venir :
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-4">
              {showtimes.map((showtime, index) => (
                <div
                  key={index}
                  className="bg-slate-700/40 text-center p-4 rounded-lg border border-slate-600 hover:bg-slate-700/60 cursor-pointer transition-colors"
                >
                  <p className="text-yellow-500 font-semibold">
                    {showtime.date}
                  </p>
                  <p className="text-white text-2xl font-bold mt-1">
                    {showtime.time}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* Trailer */}
      {trailer && (
        <section className="w-full mb-12">
          <div className="max-w-7xl mx-auto px-6 mb-6">
            <h2 className="text-3xl font-bold">Bande-annonce</h2>
          </div>
          <div className="w-full h-[80vh]">
            <iframe
              src={`https://www.youtube.com/embed/${trailer.key}`}
              title="Movie Trailer"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full"
            ></iframe>
          </div>
        </section>
      )}

      <div className="max-w-7xl mx-auto px-6 pb-12">
        {/* Similar Movies */}
        <section>
          <h2 className="text-3xl font-bold mb-6">Films similaires</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {similar.map((simMovie) => (
              <Link to={`/movie/${simMovie.id}`} key={simMovie.id}>
                <div className="group relative overflow-hidden rounded-lg cursor-pointer">
                  <img
                    src={
                      simMovie.poster_path
                        ? `${IMAGE_BASE_URL}w342${simMovie.poster_path}`
                        : "https://via.placeholder.com/342x513.png?text=No+Image"
                    }
                    alt={simMovie.title}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                    <h3 className="text-white font-bold">{simMovie.title}</h3>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
      <footer className="bg-slate-900 text-white py-16 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Main Footer Content */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 mb-12">
            {/* Popcorn Time Section */}
            <div className="lg:col-span-2">
              <div className="flex items-center mb-6">
                <h3 className="text-2xl font-bold">Popcorn Time</h3>
              </div>
              <p className="text-gray-300 leading-relaxed mb-6">
                Découvrez une expérience cinématographique exceptionnelle dans
                notre réseau de salles de cinéma premium.
              </p>

              {/* Social Media Icons */}
              <div className="flex space-x-4">
                <a
                  href="#"
                  className="w-10 h-10 bg-gray-700 hover:bg-gray-600 rounded-lg flex items-center justify-center transition-colors duration-300"
                >
                  <svg
                    className="w-5 h-5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
                  </svg>
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-gray-700 hover:bg-gray-600 rounded-lg flex items-center justify-center transition-colors duration-300"
                >
                  <svg
                    className="w-5 h-5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-gray-700 hover:bg-gray-600 rounded-lg flex items-center justify-center transition-colors duration-300"
                >
                  <svg
                    className="w-5 h-5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                  </svg>
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-gray-700 hover:bg-gray-600 rounded-lg flex items-center justify-center transition-colors duration-300"
                >
                  <svg
                    className="w-5 h-5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Liens Utiles Section */}
            <div className="lg:col-span-1">
              <h4 className="text-xl font-semibold mb-6">Liens Utiles</h4>
              <ul className="space-y-3">
                <li>
                  <a
                    href="#"
                    className="text-gray-300 hover:text-white transition-colors duration-300"
                  >
                    À propos
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-gray-300 hover:text-white transition-colors duration-300"
                  >
                    Confidentialité
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-gray-300 hover:text-white transition-colors duration-300"
                  >
                    Conditions d'utilisation
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-gray-300 hover:text-white transition-colors duration-300"
                  >
                    FAQ
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-gray-300 hover:text-white transition-colors duration-300"
                  >
                    Carrières
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact Section */}
            <div className="lg:col-span-1">
              <h4 className="text-xl font-semibold mb-6">Contact</h4>
              <div className="space-y-4">
                <div className="flex items-start">
                  <svg
                    className="w-5 h-5 text-yellow-500 mt-1 mr-3 flex-shrink-0"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <div>
                    <p className="text-gray-300">123 Avenue du Cinéma,</p>
                    <p className="text-gray-300">Casablanca 75001, Morocco</p>
                  </div>
                </div>

                <div className="flex items-center">
                  <svg
                    className="w-5 h-5 text-yellow-500 mr-3"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                  </svg>
                  <a
                    href="tel:+212628477809"
                    className="text-gray-300 hover:text-white transition-colors duration-300"
                  >
                    +212 628-47-7809
                  </a>
                </div>

                <div className="flex items-center">
                  <svg
                    className="w-5 h-5 text-yellow-500 mr-3"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                  </svg>
                  <a
                    href="mailto:contact@popcorntime.ma"
                    className="text-gray-300 hover:text-white transition-colors duration-300"
                  >
                    contact@popcorntime.ma
                  </a>
                </div>
              </div>
            </div>

            {/* Newsletter Section */}
            <div className="lg:col-span-2">
              <h4 className="text-xl font-semibold mb-6">Newsletter</h4>
              <p className="text-gray-300 mb-6 leading-relaxed">
                Inscrivez-vous pour recevoir les nouveautés et offres spéciales.
              </p>

              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  placeholder="Votre email"
                  className="flex-1 px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                />
                <button className="px-6 py-3 bg-yellow-500 hover:bg-yellow-600 text-black font-semibold rounded-lg transition-colors duration-300 whitespace-nowrap">
                  S'inscrire
                </button>
              </div>
            </div>
          </div>

          {/* Divider */}
          <hr className="border-gray-700 mb-8" />

          {/* Copyright */}
          <div className="text-center text-gray-400">
            <p>© 2025 Popcorn Time. Tous droits réservés.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default DetailsMoovie;
