import {
  FacebookIcon,
  TwitterIcon,
  InstagramIcon,
  LinkedinIcon,
  MapPinIcon,
  PhoneIcon,
  MailIcon,
} from "lucide-react";

function Footer() {
  return (
    <footer id="contacto" className="bg-gray-800 text-white pt-12 pb-6">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold mb-4">DonarEsAyudar</h3>
            <p className="text-gray-300 mb-4">
              Conectamos donantes con causas que transforman vidas y comunidades
              alrededor del mundo.
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                className="bg-gray-700 hover:bg-blue-500 p-2 rounded-full transition-colors"
              >
                <FacebookIcon className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="bg-gray-700 hover:bg-blue-400 p-2 rounded-full transition-colors"
              >
                <TwitterIcon className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="bg-gray-700 hover:bg-pink-500 p-2 rounded-full transition-colors"
              >
                <InstagramIcon className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="bg-gray-700 hover:bg-blue-600 p-2 rounded-full transition-colors"
              >
                <LinkedinIcon className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4">Enlaces rápidos</h3>
            <div className="flex flex-col gap-2">
              <a
                href="#"
                className="text-gray-300 hover:text-white transition-colors"
              >
                Sobre nosotros
              </a>
              <a
                href="#"
                className="text-gray-300 hover:text-white transition-colors"
              >
                Nuestras causas
              </a>
              <a
                href="#"
                className="text-gray-300 hover:text-white transition-colors"
              >
                Transparencia
              </a>
              <a
                href="#"
                className="text-gray-300 hover:text-white transition-colors"
              >
                Preguntas frecuentes
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4">Contacto</h3>
            <div className="space-y-2">
              <p className="flex items-center text-gray-300">
                <MapPinIcon className="h-5 w-5 mr-2" />
                Av. Principal #123, Ciudad
              </p>
              <p className="flex items-center text-gray-300">
                <PhoneIcon className="h-5 w-5 mr-2" />
                (123) 456-7890
              </p>
              <p className="flex items-center text-gray-300">
                <MailIcon className="h-5 w-5 mr-2" />
                info@donaresayudar.org
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-6 text-center text-gray-400">
          <p>&copy; 2023 DonarEsAyudar. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
