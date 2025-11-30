import { useState } from "react";
import { ArrowRightIcon } from "lucide-react";

function DonateNow({ selectedAmount, onAmountSelect }) {
  const amounts = [100, 200, 500, 1000];
  const [customAmount, setCustomAmount] = useState("");

  const handleCustomDonate = () => {
    if (customAmount) {
      alert(`¡Gracias por tu donación de $${customAmount}!`);
      setCustomAmount("");
    }
  };

  const handleAmountSelect = (amount) => {
    onAmountSelect(amount);
    alert(`¡Gracias por tu donación de $${amount}!`);
  };

  return (
    <section className="py-16 bg-gradient-to-r from-blue-500 to-green-500 text-white text-center">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          ¡Haz tu donativo ahora!
        </h2>
        <p className="text-xl mb-8 opacity-90">
          Cualquier cantidad ayuda a transformar vidas y comunidades
        </p>

        <div className="flex flex-wrap justify-center gap-4 mb-8">
          {amounts.map((amount) => (
            <button
              key={amount}
              onClick={() => handleAmountSelect(amount)}
              className={`px-6 py-3 rounded-lg font-semibold transition-all border-2 ${
                selectedAmount === amount
                  ? "bg-white text-blue-500 border-white"
                  : "bg-transparent text-white border-white hover:bg-white/20"
              }`}
            >
              ${amount}
            </button>
          ))}
        </div>

        <div className="flex justify-center items-center mb-4">
          <input
            type="number"
            value={customAmount}
            onChange={(e) => setCustomAmount(e.target.value)}
            placeholder="O ingresa otra cantidad"
            className="px-4 py-3 rounded-l-lg text-gray-800 w-64 max-w-full"
          />
          <button
            onClick={handleCustomDonate}
            className="bg-red-500 hover:bg-red-600 px-4 py-3 rounded-r-lg font-semibold transition-colors"
          >
            <ArrowRightIcon className="h-5 w-5" />
          </button>
        </div>

        <p className="opacity-90">
          También puedes convertirte en{" "}
          <a href="#" className="underline hover:no-underline font-semibold">
            donante recurrente
          </a>
        </p>
      </div>
    </section>
  );
}

export default DonateNow;
