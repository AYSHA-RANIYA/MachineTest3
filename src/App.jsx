import React from "react";
import Navbar from "./component/Navbar";
import ProductList from "./component/ProductList";
import ProductDetails from "./component/ProductDetails";
import CartPage from "./component/CartPage";
import { Routes, Route } from "react-router-dom";

function App() {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<ProductList />} />
        <Route path="/products/:id" element={<ProductDetails />} />
        <Route path="/cart" element={<CartPage />} />
      </Routes>
    </div>
  );
}

export default App
