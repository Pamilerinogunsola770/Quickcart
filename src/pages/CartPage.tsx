import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/useCart";


export function CartPage() {
  const { items, totalPrice, updateQuantity, removeItem, clearCart } =
    useCart();
  const [checkedOut, setCheckedOut] = useState(false);

  const handleCheckout = () => {
    clearCart();
    setCheckedOut(true);
  };

  if (checkedOut) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center">
        <h2 className="text-2xl font-bold text-emerald-600">
          Order Confirmed!
        </h2>
        <p className="text-slate-600 mt-2">
          Thank you for shopping with QuickCart.
        </p>
        <Link
          to="/"
          className="inline-block mt-6 bg-indigo-600 text-white px-6 py-2.5 rounded-lg font-medium"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <main className="max-w-4xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold text-slate-900 mb-6">
        Your Shopping Cart
      </h1>

      {items.length === 0 ? (
        <div className="bg-white p-10 rounded-xl border border-slate-200 text-center">
          <p className="text-slate-600 mb-4">Your cart is currently empty.</p>
          <Link to="/" className="text-indigo-600 font-medium underline">
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {items.map((item) => (
            <div
              key={item.id}
              className="bg-white p-4 rounded-xl border border-slate-200 flex items-center justify-between gap-4"
            >
              <div className="flex items-center gap-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-16 h-16 object-cover rounded"
                />
                <div>
                  <h3 className="font-semibold text-slate-900">{item.name}</h3>
                  <p className="text-sm text-slate-500">
                    ₦{item.price.toLocaleString()} each
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  className="w-8 h-8 rounded bg-slate-100 font-bold cursor-pointer"
                >
                  -
                </button>
                <span className="font-medium w-6 text-center">
                  {item.quantity}
                </span>
                <button
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  className="w-8 h-8 rounded bg-slate-100 font-bold cursor-pointer"
                >
                  +
                </button>
                <button
                  onClick={() => removeItem(item.id)}
                  className="text-sm text-rose-600 ml-2 cursor-pointer"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}

          <div className="bg-white p-6 rounded-xl border border-slate-200 flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Total Amount</p>
              <p className="text-2xl font-bold text-slate-900">
                ₦{totalPrice.toLocaleString()}
              </p>
            </div>
            <button
              onClick={handleCheckout}
              className="bg-indigo-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-indigo-700 cursor-pointer"
            >
              Complete Order
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
