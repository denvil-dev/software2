import { useState, useEffect } from "react";
import {
  CreditCardIcon,
  BanknotesIcon,
  BuildingLibraryIcon,
} from "@heroicons/react/24/outline";

function DonationForm({
  selectedCharity,
  selectedAmount,
  selectedFrequency,
  selectedMethod,
  onAmountSelect,
  onFrequencyChange,
  onMethodSelect,
  onCharitySelect, // <--- NUEVO: para seleccionar causa dinámica
}) {
  const [causes, setCauses] = useState([]);
  const [customAmount, setCustomAmount] = useState("");
  const [formData, setFormData] = useState({
    cardNumber: "",
    expiry: "",
    cvv: "",
    name: "",
    email: "",
  });

  // --- 🔥 Cargar causas desde el backend ---
  useEffect(() => {
    const fetchCauses = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await fetch(
          "http://localhost:8000/beneficiary/beneficiarys",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (!res.ok) {
          throw new Error("Error al obtener causas");
        }

        const data = await res.json();
        setCauses(data);
      } catch (err) {
        console.error("Error cargando causas:", err);
      }
    };

    fetchCauses();
  }, []);

  const amountOptions = [100, 200, 500, 1000];

  const frequencies = [
    { value: "one-time", label: "Donación única" },
    { value: "monthly", label: "Donación mensual" },
    { value: "quarterly", label: "Donación trimestral" },
    { value: "yearly", label: "Donación anual" },
  ];

  const paymentMethods = [
    { value: "card", label: "Tarjeta", icon: CreditCardIcon },
    { value: "paypal", label: "PayPal", icon: BanknotesIcon },
    { value: "bank", label: "Transferencia", icon: BuildingLibraryIcon },
  ];

  const handleCustomAmount = () => {
    const amount = parseInt(customAmount);
    if (amount && amount > 0) {
      onAmountSelect(amount);
      setCustomAmount("");
    }
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleDonate = () => {
    if (
      selectedMethod === "card" &&
      (!formData.cardNumber ||
        !formData.expiry ||
        !formData.cvv ||
        !formData.name ||
        !formData.email)
    ) {
      alert("Por favor completa todos los campos requeridos");
      return;
    }

    console.log("Procesando donación:", {
      charity: selectedCharity,
      amount: selectedAmount,
      frequency: selectedFrequency,
      method: selectedMethod,
      ...formData,
    });

    alert("¡Donación realizada con éxito!");
  };

  const selectedCause = causes.find((c) => c.id === selectedCharity);

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 pb-2 border-b-2 border-gray-100">
        Realizar donación
      </h2>

      {/* --- Selección de CAUSA desde el backend --- */}
      <div className="mb-6">
        <label className="block text-gray-700 font-semibold mb-3">
          Selecciona una causa
        </label>

        {causes.length === 0 ? (
          <div className="text-gray-500">Cargando causas...</div>
        ) : (
          <select
            value={selectedCharity}
            onChange={(e) => onCharitySelect(parseInt(e.target.value))}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg"
          >
            <option value="">Seleccionar...</option>
            {causes.map((cause) => (
              <option key={cause.id} value={cause.id}>
                {cause.nombre}
              </option>
            ))}
          </select>
        )}
      </div>

      {/* Selección de monto */}
      <div className="mb-6">
        <label className="block text-gray-700 font-semibold mb-3">
          Selecciona el monto a donar
        </label>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-3">
          {amountOptions.map((amount) => (
            <button
              key={amount}
              onClick={() => onAmountSelect(amount)}
              className={`p-3 rounded-lg border-2 font-semibold transition-all ${
                selectedAmount === amount
                  ? "border-blue-500 bg-blue-500 text-white"
                  : "border-gray-200 text-gray-700 hover:border-blue-300"
              }`}
            >
              ${amount.toLocaleString()}
            </button>
          ))}
        </div>

        <div className="flex">
          <input
            type="number"
            value={customAmount}
            onChange={(e) => setCustomAmount(e.target.value)}
            placeholder="O ingresa otro monto"
            className="flex-grow px-4 py-3 border border-gray-300 rounded-l-lg"
          />
          <button
            onClick={handleCustomAmount}
            className="bg-blue-500 text-white px-4 py-3 rounded-r-lg font-semibold"
          >
            Aplicar
          </button>
        </div>
      </div>

      {/* Frecuencia */}
      <div className="mb-6">
        <label className="block text-gray-700 font-semibold mb-3">
          Frecuencia de donación
        </label>
        <select
          value={selectedFrequency}
          onChange={(e) => onFrequencyChange(e.target.value)}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg"
        >
          {frequencies.map((freq) => (
            <option key={freq.value} value={freq.value}>
              {freq.label}
            </option>
          ))}
        </select>
      </div>

      {/* Método de pago */}
      <div className="mb-6">
        <label className="block text-gray-700 font-semibold mb-3">
          Método de pago
        </label>
        <div className="grid grid-cols-3 gap-3">
          {paymentMethods.map((method) => {
            const IconComponent = method.icon;
            return (
              <div
                key={method.value}
                onClick={() => onMethodSelect(method.value)}
                className={`p-4 border-2 rounded-lg cursor-pointer text-center ${
                  selectedMethod === method.value
                    ? "border-blue-500 bg-blue-50"
                    : "border-gray-200 hover:border-blue-300"
                }`}
              >
                <IconComponent className="h-8 w-8 mx-auto mb-2" />
                <div className="text-sm font-medium">{method.label}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Campos de tarjeta SOLO si Method === card */}
      {selectedMethod === "card" && (
        <>
          <div className="mb-4">
            <label className="block text-gray-700 font-semibold mb-2">
              Número de tarjeta
            </label>
            <input
              type="text"
              name="cardNumber"
              value={formData.cardNumber}
              onChange={handleInputChange}
              placeholder="1234 5678 9012 3456"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg"
            />
          </div>

          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                Expiración
              </label>
              <input
                type="text"
                name="expiry"
                value={formData.expiry}
                onChange={handleInputChange}
                placeholder="MM/AA"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                CVV
              </label>
              <input
                type="text"
                name="cvv"
                value={formData.cvv}
                onChange={handleInputChange}
                placeholder="123"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg"
              />
            </div>
          </div>

          <div className="mb-6">
            <label className="block text-gray-700 font-semibold mb-2">
              Nombre en la tarjeta
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              placeholder="Juan Pérez"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg"
            />
          </div>
        </>
      )}

      {/* Email */}
      <div className="mb-6">
        <label className="block text-gray-700 font-semibold mb-2">
          Correo electrónico
        </label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleInputChange}
          placeholder="tu@email.com"
          className="w-full px-4 py-3 border border-gray-300 rounded-lg"
        />
      </div>

      {/* --- RESUMEN --- */}
      <div className="bg-gray-50 rounded-lg p-6 mb-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">
          Resumen de tu donación
        </h3>

        <div className="space-y-2">
          <div className="flex justify-between">
            <span className="text-gray-600">Causa seleccionada:</span>
            <span className="font-medium">
              {selectedCause ? selectedCause.nombre : "Ninguna"}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Monto:</span>
            <span className="font-medium">
              ${selectedAmount.toLocaleString()}.00 MXN
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Frecuencia:</span>
            <span className="font-medium">{selectedFrequency}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Método:</span>
            <span className="font-medium">{selectedMethod}</span>
          </div>
        </div>
      </div>

      {/* DONAR */}
      <button
        onClick={handleDonate}
        className="w-full bg-red-500 hover:bg-red-600 text-white py-4 rounded-lg font-semibold text-lg"
      >
        Donar ahora
      </button>
    </div>
  );
}

export default DonationForm;
