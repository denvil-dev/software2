function Testimonials() {
  const testimonials = [
    {
      id: 1,
      text: "He sido donante durante 3 años y siempre recibo reportes transparentes sobre el uso de los fondos. Saber que mi contribución ayuda realmente me llena de satisfacción.",
      name: "María González",
      role: "Donante desde 2020",
      image: "https://randomuser.me/api/portraits/women/65.jpg",
    },
    {
      id: 2,
      text: "Decidí donar mensualmente y es increíble ver cómo pequeñas contribuciones constantes pueden generar grandes cambios en la comunidad.",
      name: "Carlos Rodríguez",
      role: "Donante mensual",
      image: "https://randomuser.me/api/portraits/men/32.jpg",
    },
    {
      id: 3,
      text: "Mi empresa se asoció con DonarEsAyudar para nuestro programa de RSE y ha sido una experiencia maravillosa. La transparencia y profesionalismo son excepcionales.",
      name: "Ana Martínez",
      role: "Directora de RSE",
      image: "https://randomuser.me/api/portraits/women/44.jpg",
    },
  ];

  return (
    <section id="testimonios" className="py-16 container mx-auto px-4">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-800">
        Testimonios de <span className="text-blue-500">donantes</span>
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {testimonials.map((testimonial, index) => (
          <div
            key={testimonial.id}
            className="bg-white p-6 rounded-xl shadow-lg animate-on-scroll opacity-0 translate-y-5"
            style={{ transitionDelay: `${index * 100}ms` }}
          >
            <p className="text-gray-600 italic mb-4">"{testimonial.text}"</p>
            <div className="flex items-center">
              <img
                src={testimonial.image}
                alt={testimonial.name}
                className="w-12 h-12 rounded-full mr-4"
              />
              <div>
                <h4 className="font-semibold text-gray-800">
                  {testimonial.name}
                </h4>
                <p className="text-gray-500 text-sm">{testimonial.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;
