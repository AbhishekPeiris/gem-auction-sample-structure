import { Link } from "react-router-dom";
import { useBreadcrumb } from "../../hooks/useBreadcrumb";

export default function Breadcrumb() {
  const breadcrumbs = useBreadcrumb();

  if (!breadcrumbs.length) return null;

  return (
    <nav className="text-sm text-gray-500 mb-6">
      <div className="flex items-center space-x-2">
        <Link to="/" className="hover:text-gray-700">
          Home
        </Link>

        {breadcrumbs.map((crumb, index) => (
          <span key={crumb.path} className="flex items-center space-x-2">
            <span>/</span>
            {index === breadcrumbs.length - 1 ? (
              <span className="text-gray-700 font-medium">{crumb.name}</span>
            ) : (
              <Link to={crumb.path} className="hover:text-gray-700">
                {crumb.name}
              </Link>
            )}
          </span>
        ))}
      </div>
    </nav>
  );
}
