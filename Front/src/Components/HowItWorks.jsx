import { SearchIcon, HandCoinsIcon, TrendingUpIcon } from "lucide-react";

function HowItWorks() {
  const steps = [
    {
      icon: SearchIcon,
      title: "Elige una causa",
      description:
        "Selecciona entre nuestras causas verificadas la que más te motive a ayudar.",
    },
    {
      icon: HandCoinsIcon,
      title: "Haz tu donativo",
      description:
        "Realiza tu contribución de forma segura a través de nuestro portal.",
    },
    {
      icon: TrendingUpIcon,
      title: "Sigue el impacto",
      description:
        "Recibe actualizaciones sobre cómo tu donativo está marcando la diferencia.",
    },
  ];

  return (
    <section id="como-ayudar" className="py-16 bg-gray-100">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-800">
          ¿Cómo <span className="text-blue-500">funciona?</span>
        </h2>

        <div className="flex flex-col md:flex-row justify-around items-center gap-8">
          {steps.map((step, index) => (
            <div
              key={index}
              className="text-center max-w-xs animate-on-scroll opacity-0 translate-y-5"
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="bg-white p-6 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-4 shadow-lg">
                <step.icon className="h-12 w-12 text-blue-500" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                {step.title}
              </h3>
              <p className="text-gray-600">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;
