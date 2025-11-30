import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../Components/Header";

export default function Beneficiarys() {
  const [beneficiarys, setBeneficiarys] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchBeneficiarys() {
      try {
        const token = localStorage.getItem("token");

        const res = await fetch(
          "http://localhost:8000/beneficiary/beneficiarys",
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        const data = await res.json();
        setBeneficiarys(data);
      } catch (err) {
        console.error("Error cargando beneficiarios", err);
      }
    }

    fetchBeneficiarys();
  }, []);

  return (
    <>
      <Header></Header>
      <div className="bg-gradient-to-b from-white via-blue-50 to-green-50 rounded-2xl p-8 min-h-screen">
        <h1 className="text-4xl font-bold text-center mb-10 text-blue-700">
          Causas Beneficas
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {beneficiarys.map((b) => (
            <button
              key={b.id}
              onClick={() => navigate(`/donar/${b.id}`)}
              className="
              group
              bg-white/90
              rounded-2xl
              shadow-xl
              p-5
              flex flex-col items-center
              transition-transform
              hover:scale-[1.03]
              hover:shadow-2xl
              outline-none, cursor-pointer
            "
              style={{
                background: "linear-gradient(145deg, #f8fbff, #e6fff4)",
              }}
            >
              <img
                src={`http://localhost:8000/${b.image}`}
                className="
                w-44 
                h-44 
                object-cover 
                rounded-xl 
                shadow-md 
                mb-4 
                group-hover:shadow-lg 
                transition
              "
              />

              <h2 className="text-3xl font-semibold text-blue-700 group-hover:text-blue-800">
                {b.name}
              </h2>
              <p className="text-2xl font-semibold text-blue-700 group-hover:text-blue-800">
                {b.description}
              </p>
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
