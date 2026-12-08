import { useState } from "react";
import { Link } from "react-router-dom";
import { PRODUCTS } from "../data/products";
import { useCart } from "../context/useCart";


const CATEGORIES = ["All", "Workstation", "Audio", "Accessories"] as const;

export function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const { addItem } = useCart();

  const filteredProducts =
    selectedCategory === "All"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === selectedCategory);

  return (
    <main className="max-w-6xl mx-auto px-4 py-8">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <h1 className="text-2xl font-bold text-slate-900">Tech Essentials</h1>
        <div className="flex gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-full text-sm font-medium cursor-pointer ${
                selectedCategory === cat
                  ? "bg-indigo-600 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProducts.map((product) => (
          <div
            key={product.id}
            className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col"
          >
            <Link to={`/product/${product.id}`}>
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-48 object-cover"
              />
            </Link>
            <div className="p-4 flex-1 flex flex-col justify-between">
              <div>
                <span className="text-xs font-semibold text-indigo-600 uppercase">
                  {product.category}
                </span>
                <Link to={`/product/${product.id}`}>
                  <h2 className="text-lg font-semibold text-slate-900 mt-1 hover:text-indigo-600">
                    {product.name}
                  </h2>
                </Link>
                <p className="text-slate-600 text-sm mt-1 line-clamp-2">
                  {product.description}
                </p>
              </div>
              <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between">
                <span className="font-bold text-slate-900">
                  ₦{product.price.toLocaleString()}
                </span>
                <button
                  onClick={() => addItem(product)}
                  className="bg-slate-900 text-white text-sm px-3 py-2 rounded-lg hover:bg-indigo-600 cursor-pointer"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
