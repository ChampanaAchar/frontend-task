import { useContext } from "react";
import { Link, useLocation } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { CartContext } from "../context/CartContext";

const Navbar = () => {
  const { isAuthenticated, logout } = useContext(AuthContext);
  const { cart } = useContext(CartContext);
  const location = useLocation();

  // Hide Cart button on login page (route '/')
  const showCart = isAuthenticated && location.pathname !== "/";

  return (
    <nav className="bg-gray-900 text-white px-6 py-3 flex justify-between items-center">
      {/* Logo / Shop link */}
      <Link to="/products" className="text-xl font-bold">
        Shop
      </Link>

      {/* Right side links */}
      <div className="flex gap-6 items-center">
        {/* Show Cart only if logged in and not on login page */}
        {showCart && (
          <Link to="/cart" className="relative hover:underline">
            Cart
            {cart.length > 0 && (
              <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                {cart.length}
              </span>
            )}
          </Link>
        )}

        {/* Login / Logout button */}
        {isAuthenticated ? (
          <button
            onClick={() => logout()}
            className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition-colors duration-200"
          >
            Logout
          </button>
        ) : null}
      </div>
    </nav>
  );
};

export default Navbar;
