import React from "react";

function PlantCard({ plant, addToCart }) {
  return (
    <div className="product-card">
      <img src={plant.img} alt={plant.name} />
      <h2>{plant.name}</h2>
      <p>${plant.price}</p>
      <button onClick={addToCart}>Add to Cart</button>
    </div>
  );
}

export default PlantCard;
