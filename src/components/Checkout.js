import React, { useState } from "react";
import { useLocation, Link } from "react-router-dom";
import "./Checkout.css";

function Checkout() {
  const location = useLocation();
  const { cart = [] } = location.state || [];
  const total = cart.length > 0 ? cart.reduce((sum, item) => sum + item.price, 0) : 0;

  const [customer, setCustomer] = useState({
    name: "",
    email: "",
    address: "",
  });

  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (e) => {
    setCustomer({ ...customer, [e.target.name]: e.target.value });
  };

  const handlePurchase = () => {
    if (!customer.name || !customer.email || !customer.address) {
      alert("Please fill all customer details.");
      return;
    }

    setIsProcessing(true);

    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
    }, 2000);
  };

  if (isSuccess) {
    return (
      <div className="checkout-success">
        <h2>✅ Payment Successful!</h2>
        <p>Thank you, <strong>{customer.name}</strong>! Your order has been placed.</p>
        <Link to="/" className="home-btn">Return to Home</Link>
      </div>
    );
  }

  return (
    <div className="checkout-container">
      <h1>Checkout</h1>

      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          {/* Cart Summary */}
          <div className="checkout-items">
            {cart.map((item) => (
              <div className="checkout-item" key={item.id}>
                <img src={item.image} alt={item.name} />
                <div>
                  <h3>{item.name}</h3>
                  <p>${item.price}</p>
                </div>
              </div>
            ))}
          </div>

          <h2>Total: ${total}</h2>

          {/* Customer Details Form */}
          <div className="customer-details">
            <h3>Customer Details</h3>
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={customer.name}
              onChange={handleChange}
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={customer.email}
              onChange={handleChange}
            />
            <input
              type="text"
              name="address"
              placeholder="Shipping Address"
              value={customer.address}
              onChange={handleChange}
            />
          </div>

          {/* Payment Simulation Form */}
          <div className="payment-form">
            <h3>Payment Details</h3>
            <input type="text" placeholder="Cardholder Name" />
            <input type="text" placeholder="Card Number (Demo OK)" />
            <input type="text" placeholder="Expiry Date" />
            <input type="text" placeholder="CVV" />
          </div>

          <button
            className="checkout-button"
            onClick={handlePurchase}
            disabled={isProcessing}
          >
            {isProcessing ? "Processing Payment..." : "Pay Now"}
          </button>
        </>
      )}

      <Link to="/" className="back-btn">
        ← Back to Shop
      </Link>
    </div>
  );
}

export default Checkout;
