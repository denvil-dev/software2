import { CheckCircleIcon } from "@heroicons/react/24/outline";

function ConfirmationModal({ isOpen, onClose, onDonateAgain }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl p-8 max-w-md w-full mx-auto animate-fade-in">
        <div className="text-center">
          <CheckCircleIcon className="h-16 w-16 text-green-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            ¡Donación realizada con éxito!
          </h2>
          <p className="text-gray-600 mb-6">
            Gracias por tu generosa contribución. Hemos enviado un comprobante a
            tu correo electrónico.
          </p>
          <div className="flex gap-4 justify-center">
            <button
              onClick={onClose}
              className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg font-semibold transition-colors"
            >
              Cerrar
            </button>
            <button
              onClick={onDonateAgain}
              className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold transition-colors"
            >
              Donar otra vez
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ConfirmationModal;
