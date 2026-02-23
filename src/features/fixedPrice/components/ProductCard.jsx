import { Link } from "react-router-dom";
import Badge from "../../../components/ui/Badge";
import Button from "../../../components/ui/Button";
import { formatCurrency } from "../../../utils/helpers";

export default function ProductCard({ product }) {
  const typeLabel = product?.type === "JEWELRY" ? "Jewelry" : "Gemstone";

  return (
    <div className="card space-y-3">
      <div className="rounded-lg overflow-hidden bg-gray-100">
        <img
          src={product.thumbnail || product.images?.[0]}
          alt={product.title}
          className="w-full h-56 object-cover"
        />
      </div>

      <div className="flex items-center justify-between gap-3">
        <h3 className="font-semibold line-clamp-1">{product.title}</h3>
        <Badge variant="info">{typeLabel}</Badge>
      </div>

      <p className="text-gray-500 text-sm line-clamp-2">
        {product.shortDescription || product.description}
      </p>

      <div className="flex items-center justify-between">
        <p className="text-lg font-semibold">{formatCurrency(product.price)}</p>
        {product.stock === 0 ? (
          <Badge variant="danger">Out of stock</Badge>
        ) : (
          <Badge variant="success">In stock</Badge>
        )}
      </div>

      <Link to={`/fixed/${product.id}`}>
        <Button variant="outline" className="w-full">
          View Details
        </Button>
      </Link>
    </div>
  );
}
