import { useMemo, useState } from "react";
import Button from "../../../components/ui/Button";
import Badge from "../../../components/ui/Badge";
import Modal from "../../../components/ui/Modal";
import { formatCurrency } from "../../../utils/helpers";
import { useAuth } from "../../../hooks/useAuth";
import { purchaseFixedProduct } from "../fixedService";

export default function PurchasePanel({ product }) {
  const { token, isAuthenticated } = useAuth();

  const [qty, setQty] = useState(1);
  const [shippingAddress, setShippingAddress] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const [openConfirm, setOpenConfirm] = useState(false);
  const [result, setResult] = useState(null); // success response
  const [error, setError] = useState(null);

  const maxQty = useMemo(() => {
    const stock = Number(product?.stock ?? 0);
    return stock > 0 ? stock : 1;
  }, [product]);

  const total = useMemo(() => {
    const price = Number(product?.price ?? 0);
    return price * qty;
  }, [product, qty]);

  const handleBuy = async () => {
    setError(null);

    if (!isAuthenticated) {
      setError("Please login to purchase.");
      return;
    }
    if (!product?.id) return;

    if (!shippingAddress.trim()) {
      setError("Please enter a shipping address.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await purchaseFixedProduct({
        productId: product.id,
        quantity: qty,
        shippingAddress,
        token,
      });
      setResult(res);
      setOpenConfirm(true);
    } catch (e) {
      setError(e.message || "Purchase failed");
    } finally {
      setSubmitting(false);
    }
  };

  const stock = Number(product?.stock ?? 0);
  const outOfStock = stock <= 0;

  return (
    <div className="card space-y-4">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold">Purchase</h3>
          <p className="text-gray-500 text-sm">
            Secure checkout for fixed-price items.
          </p>
        </div>

        {outOfStock ? (
          <Badge variant="danger">Out of stock</Badge>
        ) : (
          <Badge variant="success">{stock} available</Badge>
        )}
      </div>

      <div className="space-y-2">
        <label className="text-sm text-gray-600">Quantity</label>
        <div className="flex items-center gap-2">
          <button
            className="border rounded-lg px-3 py-2 hover:bg-gray-100"
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            disabled={outOfStock || qty <= 1}
          >
            -
          </button>

          <input
            type="number"
            min={1}
            max={maxQty}
            value={qty}
            onChange={(e) =>
              setQty(() => {
                const n = Number(e.target.value || 1);
                if (Number.isNaN(n)) return 1;
                return Math.min(Math.max(1, n), maxQty);
              })
            }
            className="w-20 text-center border rounded-lg px-3 py-2"
            disabled={outOfStock}
          />

          <button
            className="border rounded-lg px-3 py-2 hover:bg-gray-100"
            onClick={() => setQty((q) => Math.min(maxQty, q + 1))}
            disabled={outOfStock || qty >= maxQty}
          >
            +
          </button>
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm text-gray-600">Shipping Address</label>
        <textarea
          rows={3}
          value={shippingAddress}
          onChange={(e) => setShippingAddress(e.target.value)}
          className="w-full border rounded-lg px-3 py-2"
          placeholder="Enter delivery address..."
          disabled={outOfStock}
        />
      </div>

      <div className="flex items-center justify-between">
        <span className="text-gray-600 text-sm">Total</span>
        <span className="text-xl font-semibold">{formatCurrency(total)}</span>
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}

      <Button
        className="w-full"
        loading={submitting}
        disabled={outOfStock}
        onClick={handleBuy}
      >
        Buy Now
      </Button>

      <Modal
        isOpen={openConfirm}
        onClose={() => setOpenConfirm(false)}
        title="Purchase Successful"
      >
        <div className="space-y-3">
          <p className="text-gray-600 text-sm">
            Your order has been placed successfully.
          </p>

          <div className="border rounded-lg p-3 text-sm space-y-1">
            <p>
              <span className="text-gray-500">Item:</span>{" "}
              <span className="font-medium">{product?.title}</span>
            </p>
            <p>
              <span className="text-gray-500">Quantity:</span>{" "}
              <span className="font-medium">{qty}</span>
            </p>
            <p>
              <span className="text-gray-500">Total:</span>{" "}
              <span className="font-medium">{formatCurrency(total)}</span>
            </p>
            {result?.orderId && (
              <p>
                <span className="text-gray-500">Order ID:</span>{" "}
                <span className="font-medium">{result.orderId}</span>
              </p>
            )}
          </div>

          <Button
            variant="outline"
            className="w-full"
            onClick={() => setOpenConfirm(false)}
          >
            Close
          </Button>
        </div>
      </Modal>
    </div>
  );
}
