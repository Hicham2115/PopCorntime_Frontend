import { Film, Search, Menu, X } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { SignInButton, UserButton, useUser } from "@clerk/clerk-react";
import {
  isAuthenticated,
  getCurrentUser,
  logout,
  handleClerkSignIn,
  handleClerkSignOut,
} from "../utils/auth";
import { useState, useEffect } from "react";

function Navbar() {
  const { isSignedIn: isClerkSignedIn, user: clerkUser } = useUser();
  const [laravelUser, setLaravelUser] = useState(null);
  const [isLaravelSignedIn, setIsLaravelSignedIn] = useState(false);
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const checkLaravelAuth = () => {
      const authenticated = isAuthenticated();
      const currentUser = getCurrentUser();
      setIsLaravelSignedIn(authenticated);
      setLaravelUser(currentUser);
    };

    checkLaravelAuth();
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

  return (
    <nav className="relative -mt-12 mb-20 z-20 flex items-center justify-between p-6">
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
        <Link to="/pricing" className="hover:text-yellow-400 transition-colors">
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
  );
}

export default Navbar;
