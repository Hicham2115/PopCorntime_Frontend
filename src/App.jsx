import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { PayPalScriptProvider } from "@paypal/react-paypal-js";
import { ClerkProvider } from "@clerk/clerk-react";
import Hero from "./Components/Hero";
import MoviesShowcase from "./Components/MoviesShowcase";
import ServicesSection from "./Components/ServicesSection";
import ForfaitCinephile from "./Components/ForfaitCinephile";
import TestimonialsSection from "./Components/TestimonialsSection";
import Hero2 from "./Components/Hero2";
import Footer from "./Components/Footer";
import Films from "./Pages/Films";
import DetailsMoovie from "./Pages/DetailsMoovie";
import TarifPage from "./Pages/TarifPage";
import ComingSoon from "./Pages/ComingSoon";
import BuyTicketPage from "./Pages/BuyTicketPage";
import SignUpPage from "./Pages/SignUpPage";
import SignInPage from "./Pages/SignInPage";

// Clerk publishable key
const CLERK_PUBLISHABLE_KEY =
  "pk_test_aHVtb3JvdXMtY2FtZWwtNDcuY2xlcmsuYWNjb3VudHMuZGV2JA";

function App() {
  const paypalClientId = "sb";

  return (
    <ClerkProvider publishableKey={CLERK_PUBLISHABLE_KEY}>
      <PayPalScriptProvider
        options={{ "client-id": paypalClientId, currency: "EUR" }}
      >
        <Router>
          <Routes>
            <Route
              path="/"
              element={
                <>
                  <Hero />
                  <MoviesShowcase />
                  <ServicesSection />
                  <ForfaitCinephile />
                  <TestimonialsSection />
                  <Hero2 />
                  <Footer />
                </>
              }
            />
            <Route path="/films" element={<Films />} />
            <Route path="/movie/:id" element={<DetailsMoovie />} />
            <Route path="/pricing" element={<TarifPage />} />
            <Route path="/coming-soon" element={<ComingSoon />} />
            <Route path="/buy-ticket" element={<BuyTicketPage />} />
            <Route path="/sign-in" element={<SignInPage />} />
            <Route path="/sign-up" element={<SignUpPage />} />
          </Routes>
        </Router>
      </PayPalScriptProvider>
    </ClerkProvider>
  );
}

export default App;
