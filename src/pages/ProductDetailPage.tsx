import { useParams, Link } from "react-router-dom";
import { PRODUCTS } from "../data/products";
import { useCart } from "../context/useCart";


export function ProductDetailPage() {
  const { id } = useParams();
  const { addItem } = useCart();
  const product = PRODUCTS.find((p) => p.id === id);

  if (!product) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <p className="text-slate-600 mb-4">Product not found.</p>
        <Link to="/" className="text-indigo-600 font-medium underline">
          Back to Store
        </Link>
      </div>
    );
  }

  return (
    <main className="max-w-4xl mx-auto px-4 py-10">
      <Link to="/" className="text-sm text-slate-500 hover:text-indigo-600">
        ← Back to all products
      </Link>
      <div className="mt-6 grid md:grid-cols-2 gap-8 bg-white p-6 rounded-xl border border-slate-200">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-72 object-cover rounded-lg"
        />
        <div className="flex flex-col justify-between">
          <div>
            <span className="text-xs font-semibold text-indigo-600 uppercase">
              {product.category}
            </span>
            <h1 className="text-2xl font-bold text-slate-900 mt-1">
              {product.name}
            </h1>
            <p className="text-2xl font-bold text-slate-900 mt-4">
              ₦{product.price.toLocaleString()}
            </p>
            <p className="text-slate-600 mt-4 leading-relaxed">
              {product.description}
            </p>
          </div>
          <button
            onClick={() => addItem(product)}
            className="mt-6 w-full bg-indigo-600 text-white py-3 rounded-lg font-medium hover:bg-indigo-700 cursor-pointer"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </main>
  );
}
