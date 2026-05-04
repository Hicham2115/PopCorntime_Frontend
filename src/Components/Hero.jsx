import { useEffect, useState } from "react";
import axios from "axios";
import {
  Search,
  Star,
  Play,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
} from "lucide-react";
import { Film } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { SignInButton, UserButton, useUser } from "@clerk/clerk-react";
import {
  isAuthenticated,
  getCurrentUser,
  logout,
  handleClerkSignIn,
  handleClerkSignOut,
} from "../utils/auth";

export default function Hero() {
  const [movies, setMovies] = useState([]);
  const [current, setCurrent] = useState(0);
  const { isSignedIn: isClerkSignedIn, user: clerkUser } = useUser();
  const [laravelUser, setLaravelUser] = useState(null);
  const [isLaravelSignedIn, setIsLaravelSignedIn] = useState(false);
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    // Check Laravel authentication status on component mount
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
          setMovies(res.data.results.slice(0, 3));
        }
      })
      .catch((err) => {
        console.error("Failed to fetch movies:", err);
      });
  }, []);

  const movie = movies[current];

  const handlePrev = () => {
    setCurrent((prev) => (prev === 0 ? movies.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrent((prev) => (prev === movies.length - 1 ? 0 : prev + 1));
  };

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

  return (
    <div
      className="min-h-screen relative overflow-hidden"
      style={
        movie && movie.backdrop_path
          ? {
              backgroundImage: `url(https://image.tmdb.org/t/p/original${movie.backdrop_path})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }
          : { background: "#000" }
      }
    >
      {/* Background texture overlay */}
      <div className="absolute inset-0 bg-black/30"></div>

      {/* Navigation Header */}
      <nav className="relative z-20 flex items-center justify-between p-6">
        <div className="flex items-center space-x-2">
          <Film className="text-cinema-gold h-5 w-5" />
          <span className="text-white text-xl font-bold">Popcorn Time</span>
        </div>

        {/* Desktop Menu */}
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

        <div className="hidden md:flex items-center space-x-4">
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

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center">
          <button onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? (
              <X className="w-6 h-6 text-white" />
            ) : (
              <Menu className="w-6 h-6 text-white" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-gray-900/90 backdrop-blur-sm shadow-lg rounded-b-lg p-4 flex flex-col items-center space-y-4">
            <Link
              to="/"
              className="text-white hover:text-yellow-400 transition-colors w-full text-center py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Accueil
            </Link>
            <Link
              to="/films"
              className="text-white hover:text-yellow-400 transition-colors w-full text-center py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Films
            </Link>
            <Link
              to="/coming-soon"
              className="text-white hover:text-yellow-400 transition-colors w-full text-center py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              À venir
            </Link>
            <Link
              to="/pricing"
              className="text-white hover:text-yellow-400 transition-colors w-full text-center py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Tarifs
            </Link>

            <div className="border-t border-gray-700 w-full my-2"></div>

            {/* Mobile Auth buttons */}
            <div className="flex flex-col items-center space-y-4 w-full">
              {isSignedIn ? (
                <>
                  <div className="flex items-center space-x-4">
                    {authType === "clerk" ? (
                      <UserButton afterSignOutUrl="/" />
                    ) : (
                      <button
                        onClick={handleLaravelLogout}
                        className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-lg transition-colors"
                      >
                        Déconnexion
                      </button>
                    )}
                    <div className="text-white text-sm">
                      Bonjour,{" "}
                      {authType === "clerk"
                        ? currentUser?.firstName || "User"
                        : currentUser?.first_name || "User"}
                    </div>
                  </div>
                  <Link
                    to="/buy-ticket"
                    className="w-full"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <button className="bg-yellow-500 hover:bg-yellow-600 text-black px-4 py-2 rounded-lg font-medium transition-colors w-full">
                      Acheter un billet
                    </button>
                  </Link>
                </>
              ) : (
                <>
                  <SignInButton mode="modal">
                    <button className="bg-yellow-600 hover:bg-yellow-700 text-white px-4 py-2 rounded-lg transition-colors w-full">
                      Inscription Google
                    </button>
                  </SignInButton>
                  <Link
                    to="/sign-up"
                    className="w-full"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <button className="bg-yellow-600 hover:bg-yellow-700 text-white px-4 py-2 rounded-lg transition-colors w-full">
                      Inscription
                    </button>
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </nav>

      {/* Main Hero Content */}
      <div className="relative z-10 flex items-center justify-between px-6 h-[calc(100vh-120px)]">
        {/* Left Arrow */}
        <button
          onClick={handlePrev}
          className="text-white/70 hover:text-white transition-colors"
        >
          <ChevronLeft className="w-8 h-8" />
        </button>

        {/* Hero Content */}
        <div className="flex-1 max-w-4xl mx-8">
          <div className="mb-8 mt-8">
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-6 tracking-tight">
              {movie ? movie.title : "Titre du film"}
            </h1>
            <p className="text-xl text-white/90 max-w-2xl leading-relaxed">
              Votre destination pour une expérience cinématographique
              inoubliable
            </p>
          </div>

          {/* Movie Card */}
          <div className="bg-black/40 backdrop-blur-sm rounded-2xl p-6 max-w-2xl border border-white/10">
            {movie ? (
              <>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-2xl font-bold text-white">
                    {movie.title || "Titre du film"}
                  </h2>
                  <div className="flex items-center bg-yellow-500/20 px-3 py-1 rounded-full">
                    <Star className="w-4 h-4 text-yellow-400 mr-1 fill-current" />
                    <span className="text-yellow-400 font-medium">
                      {movie.vote_average || "-"}
                    </span>
                  </div>
                </div>
                <p className="text-white/80 text-base leading-relaxed mb-6 line-clamp-5">
                  {movie.overview || "Aucune description disponible."}
                </p>
                <div className="flex items-center space-x-4">
                  <button className="bg-yellow-500 hover:bg-yellow-600 text-black px-8 py-3 rounded-lg font-medium transition-colors flex items-center">
                    Réserver
                  </button>
                  <Link to={`/movie/${movie.id}`}>
                    <button className="bg-white/10 hover:bg-white/20 text-white px-6 py-3 rounded-lg transition-colors flex items-center backdrop-blur-sm border border-white/20">
                      <Play className="w-4 h-4 mr-2" />
                      Plus de détails
                    </button>
                  </Link>
                </div>
              </>
            ) : (
              <div className="text-white text-xl">Chargement...</div>
            )}
          </div>
        </div>

        {/* Right Arrow */}
        <button
          onClick={handleNext}
          className="text-white/70 hover:text-white transition-colors"
        >
          <ChevronRight className="w-8 h-8" />
        </button>
      </div>
    </div>
  );
}
