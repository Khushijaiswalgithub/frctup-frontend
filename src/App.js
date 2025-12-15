import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import TeamSection from "./components/TeamSection";
import LeadersCarousel from "./components/LeadersCarousel";
import AboutFrctSection from "./components/AboutFrctSection";
import DonationBanner from "./components/DonationBanner";
import RegistrationStepsSection from "./components/RegistrationStepsSection";


// ... existing code ...
function HomePage() {
  return (
    <>
      <Hero />
      <TeamSection />
      <LeadersCarousel />
      <AboutFrctSection />
      <DonationBanner />
      <RegistrationStepsSection />
    </>
  );
}
function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-gray-100">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage/>} />
            <Route path="/member-list" element={<h1>Member List Page</h1>} />
            <Route
              path="/beti-vivah-sahyog-suchi"
              element={<h1>Beti Vivah Sahyog Suchi Page</h1>}
            />
            <Route
              path="/varshik-dan-suchi"
              element={<h1>Varshik Dan Suchi Page</h1>}
            />
            <Route path="/death-sahyog" element={<h1>Death Sahyog Page</h1>} />
            <Route path="/registration" element={<h1>Registration Page</h1>} />
            <Route path="/niyamawali" element={<h1>Niyamawali Page</h1>} />
            <Route
              path="/sahyog-aavedan"
              element={<h1>Sahyog Aavedan Page</h1>}
            />
            <Route
              path="/aavedan-suchi"
              element={<h1>Aavedan Suchi Page</h1>}
            />
            <Route path="/login" element={<h1>Login Page</h1>} />
            <Route path="/about" element={<h1>About Page</h1>} />
            <Route path="/academics" element={<h1>Academics Page</h1>} />
            <Route path="/admissions" element={<h1>Admissions Page</h1>} />
            <Route path="/contact" element={<h1>Contact Page</h1>} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

// ... existing code ...

export default App;