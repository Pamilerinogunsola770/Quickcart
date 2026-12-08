import { Link } from "react-router-dom";
import { useCart } from "../context/useCart";

export function Navbar() {
  const { totalItems } = useCart();

  return (
    <header className="sticky top-0 z-10 bg-white border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="text-xl font-bold text-indigo-600">
          QuickCart
        </Link>
        <nav className="flex items-center gap-6">
          <Link
            to="/"
            className="text-slate-600 hover:text-indigo-600 font-medium"
          >
            Store
          </Link>
          <Link
            to="/cart"
            className="relative bg-indigo-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-indigo-700"
          >
            Cart ({totalItems})
          </Link>
        </nav>
      </div>
    </header>
  );
}
