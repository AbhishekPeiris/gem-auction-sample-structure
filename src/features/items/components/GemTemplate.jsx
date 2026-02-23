import ItemGallery from "./ItemGallery";
import { formatCarat } from "../itemUtils";
import Badge from "../../../components/ui/Badge";
import Button from "../../../components/ui/Button";
import { formatCurrency } from "../../../utils/helpers";

export default function GemTemplate({ item }) {
  return (
    <div className="grid md:grid-cols-2 gap-10">
      <ItemGallery images={item.images} />

      <div className="space-y-4">
        <h1 className="text-3xl title-font">{item.title}</h1>

        <p className="text-gray-500">Origin: {item.origin}</p>

        <p className="text-gray-500">Carat: {formatCarat(item.carat)}</p>

        <Badge variant="info">{item.color}</Badge>

        <p className="text-2xl font-semibold">{formatCurrency(item.price)}</p>

        <Button>Place Bid</Button>
      </div>
    </div>
  );
}
