import React from "react";
import Header from "./components/Header";
import ProductListing from "./components/ProductListing";
import ShoppingCart from "./components/ShoppingCart";

function App() {
  return (
    <div>
      <Header />
      <ProductListing />
      <ShoppingCart />
    </div>
  );
}

export default App;
