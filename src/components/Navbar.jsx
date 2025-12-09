import { Link, NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { cartItems } = useCart();
  const { user, logout } = useAuth();

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav className="navbar">
      <div className="nav-left">
        <Link to="/" className="logo">
          Shoping Mart
        </Link>
      </div>

      <div className="nav-center">
        <NavLink to="/" className="nav-link">
          Home
        </NavLink>
        <NavLink to="/products" className="nav-link">
          Products
        </NavLink>
      </div>

      <div className="nav-right">
        <NavLink to="/cart" className="nav-link">
          Cart ({cartCount})
        </NavLink>

        {user ? (
          <>
            <NavLink to="/profile" className="nav-link">
              {user.name}
            </NavLink>
            <button className="btn-small" onClick={logout}>
              Logout
            </button>
          </>
        ) : (
          <NavLink to="/auth" className="nav-link">
            Login
          </NavLink>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
