
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";


const Cart = () => {
  const [cartItems, setCartItems] = useState([]);
  const [coupon, setCoupon] = useState("");
  const [discount, setDiscount] = useState(0);
  const [couponMessage, setCouponMessage] = useState("");

  const navigate = useNavigate();

  // Load cart from localStorage
  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCartItems(savedCart);
  }, []);

  // Save updated cart
  const updateCart = (updatedItems) => {
    setCartItems(updatedItems);
    localStorage.setItem("cart", JSON.stringify(updatedItems));
  };

  // Increase quantity
  const increaseQty = (id) => {
    const updatedItems = cartItems.map((item) => {
      if (item.id === id) {
        const stock = Number(item.stock) || 99;

        if (item.quantity < stock) {
          return { ...item, quantity: item.quantity + 1 };
        }
      }
      return item;
    });

    updateCart(updatedItems);
  };

  // Decrease quantity
  const decreaseQty = (id) => {
    const updatedItems = cartItems
      .map((item) => {
        if (item.id === id) {
          return { ...item, quantity: item.quantity - 1 };
        }
        return item;
      })
      .filter((item) => item.quantity > 0);

    updateCart(updatedItems);
  };

  // Remove item
  const removeItem = (id) => {
    const updatedItems = cartItems.filter((item) => item.id !== id);
    updateCart(updatedItems);
  };

  // Price calculations
  const subtotal = cartItems.reduce(
    (total, item) =>
      total + Number(item.price || 0) * item.quantity,
    0
  );

  const deliveryCharge = subtotal === 0 || subtotal >= 499 ? 0 : 49;
  const couponDiscount = discount;
  const total = subtotal + deliveryCharge - couponDiscount;

  // Apply coupon
  const applyCoupon = () => {
    if (coupon.trim().toUpperCase() === "SAVE10") {
      const amount = Math.round(subtotal * 0.10);
      setDiscount(amount);
      setCouponMessage("Coupon applied! 10% discount added.");
    } else {
      setDiscount(0);
      setCouponMessage("Invalid coupon code.");
    }
  };

  // Checkout
  const handleCheckout = () => {
    navigate("/checkout");
  };

  return (
    <div className="cart-page">

      <div className="cart-heading">
        <h1>My Shopping Cart</h1>
        <p>Home / Cart</p>
      </div>

      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <div className="empty-cart-icon">🛒</div>
          <h2>Your Cart is Empty!</h2>
          <p>Looks like you haven't added anything to your cart yet.</p>

          <Link to="/" className="continue-shopping">
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="cart-layout">

          {/* Cart Products */}
          <div className="cart-products">

            <div className="cart-products-heading">
              <h2>Shopping Cart ({cartItems.length} Items)</h2>
              <Link to="/">Continue Shopping</Link>
            </div>

            {cartItems.map((item) => (
              <div className="cart-item" key={item.id}>

                <div className="cart-item-image">
                  <img
                    src={item.image || item.images?.[0]}
                    alt={item.name}
                  />
                </div>

                <div className="cart-item-details">
                  <h3>{item.name}</h3>

                  {item.brand && <p>Brand: {item.brand}</p>}

                  <div className="cart-price">
                    <strong>₹{Number(item.price).toLocaleString("en-IN")}</strong>

                    {item.oldPrice && (
                      <del>
                        ₹{Number(item.oldPrice).toLocaleString("en-IN")}
                      </del>
                    )}
                  </div>

                  <div className="cart-item-actions">

                    <div className="quantity-control">
                      <button onClick={() => decreaseQty(item.id)}>
                        -
                      </button>

                      <span>{item.quantity}</span>

                      <button
                        onClick={() => increaseQty(item.id)}
                        disabled={item.quantity >= (Number(item.stock) || 99)}
                      >
                        +
                      </button>
                    </div>

                    <button
                      className="remove-item"
                      onClick={() => removeItem(item.id)}
                    >
                      Remove
                    </button>

                  </div>
                </div>

                <div className="cart-item-total">
                  ₹{(Number(item.price) * item.quantity).toLocaleString("en-IN")}
                </div>

              </div>
            ))}

          </div>

          {/* Order Summary */}
          <div className="cart-summary">

            <h2>Order Summary</h2>

            <div className="coupon-box">
              <h4>Apply Coupon</h4>

              <div className="coupon-input">
                <input
                  type="text"
                  placeholder="Enter coupon code"
                  value={coupon}
                  onChange={(e) => setCoupon(e.target.value)}
                />

                <button onClick={applyCoupon}>Apply</button>
              </div>

              {couponMessage && (
                <p className={discount > 0 ? "coupon-success" : "coupon-error"}>
                  {couponMessage}
                </p>
              )}

              <small>Try code: SAVE10</small>
            </div>

            <div className="summary-row">
              <span>Subtotal</span>
              <span>₹{subtotal.toLocaleString("en-IN")}</span>
            </div>

            <div className="summary-row">
              <span>Delivery Charges</span>
              <span>
                {deliveryCharge === 0 ? "FREE" : `₹${deliveryCharge}`}
              </span>
            </div>

            <div className="summary-row discount-row">
              <span>Discount</span>
              <span>- ₹{couponDiscount.toLocaleString("en-IN")}</span>
            </div>

            <div className="summary-total">
              <strong>Total Amount</strong>
              <strong>₹{total.toLocaleString("en-IN")}</strong>
            </div>

            <p className="delivery-note">
              {deliveryCharge === 0
                ? "Congratulations! You got free delivery."
                : `Add ₹${499 - subtotal} more to get free delivery.`}
            </p>

            <button className="checkout-btn" onClick={handleCheckout}>
              Proceed to Checkout →
            </button>

            <div className="cart-benefits">
              <p>✓ Secure Shopping</p>
              <p>✓ Safe & Secure Payment</p>
              <p>✓ Easy Returns</p>
            </div>

          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
