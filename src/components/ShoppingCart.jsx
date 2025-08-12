import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import {
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
} from "../redux/plantSlice";

function ShoppingCart() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.plant.cart);

  // Calculate total number of items and total cost
  const totalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const totalCost = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  const handleCheckout = () => {
    if (totalItems === 0) {
      alert(
        "Your cart is empty. Please add items to your cart before checking out."
      );
    } else {
      alert(
        `Checking out ${totalItems} items for a total of $${totalCost.toFixed(
          2
        )}!`
      );
      // Here, you can add more logic to navigate to a checkout page or process the payment
    }
  };

  return (
    <div id="cart">
      <h2>Your Cart</h2>
      {cartItems.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <>
          {cartItems.map((item) => (
            <div key={item.id} className="cart-item">
              <h3>{item.name}</h3>
              <p>Price: ${item.price}</p>
              <p>Quantity: {item.quantity}</p>
              <button onClick={() => dispatch(increaseQuantity(item.id))}>
                Increase
              </button>
              <button onClick={() => dispatch(decreaseQuantity(item.id))}>
                Decrease
              </button>
              <button onClick={() => dispatch(removeFromCart(item.id))}>
                Remove
              </button>
            </div>
          ))}
          <div className="cart-summary">
            <p>Total Items: {totalItems}</p>
            <p>Total Cost: ${totalCost.toFixed(2)}</p>
          </div>
          <button className="checkout-button" onClick={handleCheckout}>
            Checkout
          </button>
          <Link className="continue-shopping-button" to="/products">
            Continue Shopping
          </Link>
        </>
      )}
    </div>
  );
}

export default ShoppingCart;
