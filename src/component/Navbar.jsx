import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "./context/CartContext";

function Navbar() {
  const { cartCount } = useCart();
  return (
    <nav style={{ marginBottom: 20 }}>
      <Link to="/">Products</Link> |{" "}
      <Link to="/cart">Cart ({cartCount})</Link>
    </nav>
  );
}

export default Navbar
