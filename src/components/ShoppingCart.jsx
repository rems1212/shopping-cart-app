import React, { useState } from "react";
import "./ShoppingCart.css";

const ShoppingCart = () => {
  // Cart state
  const [cart, setCart] = useState([]);

  // Add to cart
  const addToCart = (product) => {
    const existingItem = cart.find((item) => item.id === product.id);
    if (existingItem) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  // Remove from cart
  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  // Update quantity
  const updateQuantity = (id, action) => {
    setCart(
      cart.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity: action === "increase" ? item.quantity + 1 : Math.max(item.quantity - 1, 1),
            }
          : item
      )
    );
  };

  // Calculate total
  const totalPrice = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  // Dummy Products
  const products = [
    { id: 1, name: "Laptop", price: 50000 },
    { id: 2, name: "Mobile", price: 20000 },
    { id: 3, name: "Headphones", price: 3000 },
  ];

  return (
    <div className="shop-container">
  <h2>Products</h2>
  {products.map((product) => (
    <div className="product-card" key={product.id}>
      <span>{product.name} - ₹{product.price}</span>
      <button className="add-btn" onClick={() => addToCart(product)}>
        Add to Cart
      </button>
    </div>
  ))}

  <h2>Shopping Cart</h2>
  {cart.length === 0 ? (
    <p>Cart is empty 🛒</p>
  ) : (
    cart.map((item) => (
      <div className="cart-item" key={item.id}>
        <span>
          {item.name} - ₹{item.price} x {item.quantity}
        </span>
        <div className="cart-actions">
          <button
            className="inc-btn"
            onClick={() => updateQuantity(item.id, "increase")}
          >
            +
          </button>
          <button
            className="dec-btn"
            onClick={() => updateQuantity(item.id, "decrease")}
          >
            -
          </button>
          <button
            className="remove-btn"
            onClick={() => removeFromCart(item.id)}
          >
            Remove
          </button>
        </div>
      </div>
    ))
  )}

  <h3>Total: ₹{totalPrice}</h3>
</div>

  );
};

export default ShoppingCart;
