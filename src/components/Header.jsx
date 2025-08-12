import React from "react";
import { Link } from "react-router-dom";

function Header({ cartItemCount }) {
  return (
    <header>
      <Link to="/">
        {" "}
        <h1>Paradise Nursery</h1>
      </Link>

      <nav>
        <Link to="/products">Products</Link>
        <Link to="/cart">Cart ({cartItemCount})</Link>
      </nav>
    </header>
  );
}

export default Header;
