import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "./context/CartContext";

function ProductList() {
  const { addToCart } = useCart();

  const products = [
    { id: 1, name: "Bag", description: "", price: 3000, image: "https://cf.shopee.ph/file/0e56192d93cb0432b0a38aaead6fa29a" },
    { id: 2, name: "Foundation",description: "",price: 999, image: "https://th.bing.com/th/id/OIP.tyfE91ZTQh5vvSw5g5xo9gHaHa?w=187&h=188&c=7&r=0&o=7&cb=12&dpr=1.3&pid=1.7&rm=3" },
    { id: 3, name: "High heels", description: "Noise cancelling", price: 10999, image: "https://th.bing.com/th/id/OIP.yMESuaHCpQN6LgI9MgmRDwHaF7?w=236&h=188&c=7&r=0&o=7&cb=12&dpr=1.3&pid=1.7&rm=3" },
  ];

  return (
    <div>
      <h2>Products</h2>
      <div style={{ display: "flex", gap: "20px" }}>
        {products.map((p) => (
          <div key={p.id} style={{ border: "1px solid #ccc", padding: "10px" }}>
            <img src={p.image} alt={p.name} width="150" />
            <h3>{p.name}</h3>
            <p>${p.price}</p>
            <Link to={`/products/${p.id}`}>
              <button>View Details</button>
            </Link>
            <button onClick={() => addToCart(p)}>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList
