import { useState } from "react";
import Header from "../Components/Header";
import Breadcrumb from "../Components/Breadcrumb";
import CharitySelection from "../Components/CharitySelection";
import DonationForm from "../Components/DonationForm";
import ConfirmationModal from "../Components/ConfirmationModal";
import Footer from "../Components/Footer";

function DonatePage() {
  const [selectedCharity, setSelectedCharity] = useState("alimentos");
  const [selectedAmount, setSelectedAmount] = useState(500);
  const [selectedFrequency, setSelectedFrequency] = useState("one-time");
  const [selectedMethod, setSelectedMethod] = useState("card");
  const [showConfirmation, setShowConfirmation] = useState(false);

  const handleDonate = () => {
    // Aquí procesarías la donación
    setShowConfirmation(true);
  };

  const handleCloseModal = () => {
    setShowConfirmation(false);
  };

  const handleDonateAgain = () => {
    setShowConfirmation(false);
    // Resetear formulario si es necesario
    setSelectedAmount(500);
    setSelectedFrequency("one-time");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <Breadcrumb />

      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Selección de caridad */}
          <div className="lg:col-span-1">
            <CharitySelection
              selectedCharity={selectedCharity}
              onCharitySelect={setSelectedCharity}
            />
          </div>

          {/* Formulario de donación */}
          <div className="lg:col-span-2">
            <DonationForm
              selectedCharity={selectedCharity}
              selectedAmount={selectedAmount}
              selectedFrequency={selectedFrequency}
              selectedMethod={selectedMethod}
              onAmountSelect={setSelectedAmount}
              onFrequencyChange={setSelectedFrequency}
              onMethodSelect={setSelectedMethod}
              onDonate={handleDonate}
            />
          </div>
        </div>
      </main>

      <Footer />

      <ConfirmationModal
        isOpen={showConfirmation}
        onClose={handleCloseModal}
        onDonateAgain={handleDonateAgain}
      />
    </div>
  );
}

export default DonatePage;
