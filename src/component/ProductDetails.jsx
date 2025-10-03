import React from "react";
import { useParams } from "react-router-dom";
import { useCart } from "./context/CartContext";

function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const products = [
    { id: 1, name: "BAG", description: "A lightWeight,flexible container meant for carrying things", price: 1000, image: "https://cf.shopee.ph/file/0e56192d93cb0432b0a38aaead6fa29a" },
    { id: 2, name: "FOUNDATION", description: "Master Lin Gold & Rose Body & Face Oil Enchanting skincare oil for face & body", price: 600, image: "https://th.bing.com/th/id/OIP.tyfE91ZTQh5vvSw5g5xo9gHaHa?w=187&h=188&c=7&r=0&o=7&cb=12&dpr=1.3&pid=1.7&rm=3" },
    { id: 3, name: "HIGH HEELS", description: "A type of shoes with upward-angled sole", price: 200, image:"https://th.bing.com/th/id/OIP.yMESuaHCpQN6LgI9MgmRDwHaF7?w=236&h=188&c=7&r=0&o=7&cb=12&dpr=1.3&pid=1.7&rm=3" },
  ];

  const product = products.find((p) => p.id === Number(id));
  if (!product) return <h2>Product Not Found</h2>;

  return (
    <div>
      <h2>{product.name}</h2>
      <img src={product.image} alt={product.name} width="200" />
      <p>{product.description}</p>
      <p>${product.price}</p>
      <button onClick={() => addToCart(product)}>Add to Cart</button>
    </div>
  );
}

export default ProductDetails
