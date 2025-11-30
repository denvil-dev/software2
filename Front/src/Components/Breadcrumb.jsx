import { Link } from "react-router-dom";

function Breadcrumb() {
  return (
    <nav className="bg-white py-4 shadow-sm">
      <div className="container mx-auto px-4">
        <ol className="flex items-center space-x-2 text-sm">
          <li>
            <Link
              to="/"
              className="text-blue-500 hover:text-blue-600 transition-colors"
            >
              Inicio
            </Link>
          </li>
          <li className="text-gray-400">/</li>
          <li>
            <Link
              to="/causas"
              className="text-blue-500 hover:text-blue-600 transition-colors"
            >
              Causas
            </Link>
          </li>
          <li className="text-gray-400">/</li>
          <li className="text-gray-600">Donar</li>
        </ol>
      </div>
    </nav>
  );
}

export default Breadcrumb;
