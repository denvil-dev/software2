import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Beneficiarys() {
  const [data, setData] = useState([]);
  const [page, setPage] = useState(1);
  const pageSize = 10;

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await fetch(
          "http://localhost:8000/beneficiary/beneficiarys",
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        const json = await res.json();
        setData(json);
      } catch (err) {
        console.error(err);
      }
    };
    fetchData();
  }, []);

  const paginated = data.slice((page - 1) * pageSize, page * pageSize);
  const totalPages = Math.ceil(data.length / pageSize);

  return (
    <div className="w-full min-h-screen bg-blue-50 flex flex-col items-center p-6">
      <h1 className="text-3xl font-bold text-blue-900 mb-6">
        Causas Benéficas
      </h1>

      <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {paginated.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-2xl shadow-md p-4 flex flex-col"
          >
            <img
              src={item.imageUrl}
              alt={item.title}
              className="w-full h-40 object-cover rounded-lg mb-3 border border-blue-100"
            />

            <h2 className="text-xl font-semibold text-blue-900">
              {item.title}
            </h2>
            <p className="text-sm text-blue-700 mt-1 flex-grow">
              {item.description}
            </p>

            <Link
              to="/donar"
              className="mt-4 bg-red-500 hover:bg-red-600 text-white text-center py-2 rounded-xl font-semibold shadow"
            >
              Donar ahora
            </Link>
          </div>
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex mt-8 gap-3">
          <button
            onClick={() => setPage((p) => Math.max(p - 1, 1))}
            className="px-4 py-2 bg-blue-200 text-blue-900 rounded-xl hover:bg-blue-300"
          >
            Anterior
          </button>

          <span className="px-4 py-2 bg-blue-100 rounded-xl text-blue-900 font-semibold">
            Página {page} / {totalPages}
          </span>

          <button
            onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
            className="px-4 py-2 bg-blue-200 text-blue-900 rounded-xl hover:bg-blue-300"
          >
            Siguiente
          </button>
        </div>
      )}
    </div>
  );
}
