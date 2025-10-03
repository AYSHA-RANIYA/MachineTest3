import React from "react";
import { useCart } from "./context/CartContext";

function CartPage() {
  const { cart, updateQuantity, totalAmount } = useCart();

  return (
    <div>
      <h2>Your Cart</h2>
      {cart.length === 0 ? (
        <p>No items in cart</p>
      ) : (
        <div>
          {cart.map((item) => (
            <div key={item.id} style={{ border: "1px solid #ccc", margin: 10, padding: 10 }}>
              <img src={item.image} alt={item.name} width="80" />
              <h4>{item.name}</h4>
              <p>${item.price}</p>
              <input
                type="number"
                min="1"
                value={item.quantity}
                onChange={(e) => updateQuantity(item.id, Number(e.target.value))}
              />
            </div>
          ))}
          <h3>Total: ${totalAmount}</h3>
        </div>
      )}
    </div>
  );
}

export default CartPage
