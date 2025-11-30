// components/LandingPage.jsx
import { useState, useEffect } from "react";
import Header from "../Components/Header";
import Hero from "../Components/Hero";
import Causes from "../Components/Causes";
import HowItWorks from "../Components/HowItWorks";
import Testimonials from "../Components/Testimonials";
import DonateNow from "../Components/DonateNow";
import Footer from "../Components/Footer";

function Home() {
  const [selectedAmount, setSelectedAmount] = useState(1000);

  useEffect(() => {
    // Animación al hacer scroll
    const handleScroll = () => {
      const elements = document.querySelectorAll(".animate-on-scroll");
      elements.forEach((element) => {
        const elementPosition = element.getBoundingClientRect().top;
        const screenPosition = window.innerHeight / 1.3;
        if (elementPosition < screenPosition) {
          element.classList.add("opacity-100", "translate-y-0");
          element.classList.remove("opacity-0", "translate-y-5");
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    // Disparar una vez al cargar
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <Hero />
      <Causes />
      <HowItWorks />
      <Testimonials />
      <DonateNow
        selectedAmount={selectedAmount}
        onAmountSelect={setSelectedAmount}
      />
      <Footer />
    </div>
  );
}

export default Home;
