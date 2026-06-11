import { Link } from "react-router-dom";
import { FaShoppingCart } from "react-icons/fa";

function Navbar({ cartCount }) {
  return (
    <nav className="navbar">
      <h2>⚡ GroMart</h2>

      <Link to="/cart">
        <FaShoppingCart />
        {" "}
        {cartCount}
      </Link>
    </nav>
  );
}

export default Navbar;