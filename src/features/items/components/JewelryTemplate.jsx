import ItemGallery from "./ItemGallery";
import Badge from "../../../components/ui/Badge";
import Button from "../../../components/ui/Button";
import { formatCurrency } from "../../../utils/helpers";

export default function JewelryTemplate({ item }) {
  return (
    <div className="grid md:grid-cols-2 gap-10">
      <ItemGallery images={item.images} />

      <div className="space-y-4">
        <h1 className="text-3xl title-font">{item.title}</h1>

        <p className="text-gray-500">Metal: {item.metal}</p>

        <p className="text-gray-500">Weight: {item.weight}g</p>

        <Badge variant="warning">{item.category}</Badge>

        <p className="text-2xl font-semibold">{formatCurrency(item.price)}</p>

        <Button>Buy Now</Button>
      </div>
    </div>
  );
}
