import { ArrowRightIcon } from "lucide-react";

function Hero() {
  return (
    <section
      id="inicio"
      className="relative bg-gradient-to-r from-black/60 to-black/60 min-h-[70vh] flex items-center justify-center text-white text-center"
      style={{
        backgroundImage: `url('https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-4xl md:text-6xl font-bold mb-6 text-shadow-lg">
          Tu donativo puede cambiar vidas
        </h1>
        <p className="text-xl md:text-2xl mb-8 opacity-90">
          Únete a nuestra comunidad de donantes y ayuda a quienes más lo
          necesitan. Cada contribución, sin importar su tamaño, marca la
          diferencia.
        </p>
        <button className="bg-red-500 hover:bg-red-600 text-white px-8 py-3 rounded-full font-semibold text-lg transition-all duration-300 transform hover:-translate-y-1 flex items-center mx-auto">
          Hacer una donación
          <ArrowRightIcon className="ml-2 h-5 w-5" />
        </button>
      </div>
    </section>
  );
}

export default Hero;
