function CharitySelection({ selectedCharity, onCharitySelect }) {
  const charities = [
    {
      id: "alimentos",
      name: "Ayuda alimentaria",
      description: "Alimentos para familias necesitadas",
      image:
        "https://images.unsplash.com/photo-1577896851231-70ef18881754?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80",
    },
    {
      id: "educacion",
      name: "Educación infantil",
      description: "Material escolar y becas educativas",
      image:
        "https://images.unsplash.com/photo-1532634922-8fe0b757fb13?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1172&q=80",
    },
    {
      id: "salud",
      name: "Salud comunitaria",
      description: "Tratamientos médicos y prevención",
      image:
        "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1171&q=80",
    },
    {
      id: "vivienda",
      name: "Vivienda digna",
      description: "Refugio para personas sin hogar",
      image:
        "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80",
    },
    {
      id: "medio-ambiente",
      name: "Medio ambiente",
      description: "Conservación de ecosistemas",
      image:
        "https://images.unsplash.com/photo-1418065460487-3e41a6c84dc5?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80",
    },
  ];

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 pb-2 border-b-2 border-gray-100">
        Elige una causa
      </h2>

      <div className="space-y-4">
        {charities.map((charity) => (
          <div
            key={charity.id}
            onClick={() => onCharitySelect(charity.id)}
            className={`flex items-center p-4 border-2 rounded-lg cursor-pointer transition-all duration-300 ${
              selectedCharity === charity.id
                ? "border-blue-500 bg-blue-50 transform -translate-y-1 shadow-md"
                : "border-gray-200 hover:border-blue-300 hover:shadow-md"
            }`}
          >
            <div className="w-16 h-16 rounded-full overflow-hidden mr-4 flex-shrink-0">
              <img
                src={charity.image}
                alt={charity.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-grow">
              <h3 className="font-semibold text-gray-800">{charity.name}</h3>
              <p className="text-gray-600 text-sm">{charity.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CharitySelection;
