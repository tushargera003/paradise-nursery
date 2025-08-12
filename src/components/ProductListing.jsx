import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { addToCart } from "../redux/plantSlice";
import PlantCard from "./PlantCard";

const products = [
  {
    id: 1,
    name: "Aloe Vera",
    price: 10,
    img: "https://images.pexels.com/photos/4503274/pexels-photo-4503274.jpeg?auto=compress&cs=tinysrgb&w=250&h=150&fit=crop",
  },
  {
    id: 2,
    name: "Fiddle Leaf Fig",
    price: 20,
    img: "https://images.pexels.com/photos/6208086/pexels-photo-6208086.jpeg?auto=compress&cs=tinysrgb&w=250&h=150&fit=crop",
  },
  {
    id: 3,
    name: "Snake Plant",
    price: 15,
    img: "https://images.pexels.com/photos/6208085/pexels-photo-6208085.jpeg?auto=compress&cs=tinysrgb&w=250&h=150&fit=crop",
  },
  //   {
  //     id: 4,
  //     name: "Peace Lily",
  //     price: 25,
  //     img: "https://images.pexels.com/photos/5946027/pexels-photo-5946027.jpeg?auto=compress&cs=tinysrgb&w=250&h=150&fit=crop",
  //   },
  {
    id: 5,
    name: "Spider Plant",
    price: 12,
    img: "https://images.pexels.com/photos/9704266/pexels-photo-9704266.jpeg?auto=compress&cs=tinysrgb&w=250&h=150&fit=crop",
  },
  {
    id: 6,
    name: "Pothos",
    price: 18,
    img: "https://images.pexels.com/photos/12139687/pexels-photo-12139687.jpeg?auto=compress&cs=tinysrgb&w=250&h=150&fit=crop",
  },
];

function ProductListing() {
  const dispatch = useDispatch();

  return (
    <div id="products">
      {products.map((plant) => (
        <PlantCard
          key={plant.id}
          plant={plant}
          addToCart={() => dispatch(addToCart(plant))}
        />
      ))}
    </div>
  );
}

export default ProductListing;
