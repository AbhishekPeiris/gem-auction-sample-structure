import Button from "../../../components/ui/Button";
import { formatCurrency } from "../../../utils/helpers";
import { Link } from "react-router-dom";

export default function StoreCard({ item }) {
  return (
    <div className="card space-y-4">
      <img
        src={item.thumbnail}
        alt={item.title}
        className="w-full h-60 object-cover rounded-lg"
      />

      <h2 className="text-lg font-semibold">{item.title}</h2>

      <p className="text-gray-500">{formatCurrency(item.price)}</p>

      <Link to={`/store/${item.id}`}>
        <Button variant="outline" size="sm">
          View Details
        </Button>
      </Link>
    </div>
  );
}
