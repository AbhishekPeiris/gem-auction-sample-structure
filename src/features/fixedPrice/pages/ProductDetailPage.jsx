import { useEffect } from "react";
import { useParams } from "react-router-dom";
import Loader from "../../../components/ui/Loader";
import EmptyState from "../../../components/shared/EmptyState";
import Badge from "../../../components/ui/Badge";
import ItemGallery from "../../items/components/ItemGallery";
import PurchasePanel from "../components/PurchasePanel";
import { formatCurrency } from "../../../utils/helpers";
import { useFixedStore } from "../fixedStore";
import { getFixedProductById } from "../fixedService";

export default function ProductDetailPage() {
  const { id } = useParams();

  const { product, loadingDetail, setDetailLoading, setProduct, clearProduct } =
    useFixedStore();

  useEffect(() => {
    const load = async () => {
      setDetailLoading(true);
      try {
        const data = await getFixedProductById(id);
        setProduct(data);
      } catch (e) {
        console.error(e);
        setProduct(null);
      } finally {
        setDetailLoading(false);
      }
    };

    load();
    return () => clearProduct();
  }, [id, setDetailLoading, setProduct, clearProduct]);

  if (loadingDetail) return <Loader />;

  if (!product)
    return (
      <EmptyState
        title="Product Not Found"
        description="This item may have been removed or is unavailable."
      />
    );

  const typeLabel = product.type === "JEWELRY" ? "Jewelry" : "Gemstone";

  return (
    <div className="space-y-8">
      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h1 className="text-3xl title-font">{product.title}</h1>
              <p className="text-gray-500 mt-1">{typeLabel}</p>
            </div>

            <Badge variant="info">{typeLabel}</Badge>
          </div>

          <ItemGallery images={product.images || []} />

          <div className="card space-y-3">
            <h2 className="text-xl font-semibold">Details</h2>
            <p className="text-gray-600">{product.description}</p>

            <div className="flex flex-wrap gap-2 pt-2">
              {product.origin && (
                <Badge variant="default">{product.origin}</Badge>
              )}
              {product.color && (
                <Badge variant="default">{product.color}</Badge>
              )}
              {product.metal && (
                <Badge variant="default">{product.metal}</Badge>
              )}
              {product.carat && (
                <Badge variant="default">{product.carat} ct</Badge>
              )}
            </div>

            <p className="text-2xl font-semibold pt-2">
              {formatCurrency(product.price)}
            </p>
          </div>
        </div>

        <div className="lg:col-span-1">
          <PurchasePanel product={product} />
        </div>
      </div>
    </div>
  );
}
