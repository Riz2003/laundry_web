import "./Payment.css";
import { useState } from "react";

function Payment() {

  const [method, setMethod] = useState("upi");

  const total = 1071;

  const handlePayment = () => {

    alert("Payment Successful ✅");

    // Later:
    // Razorpay Integration
    // Navigate("/order-success")

  };

  return (

    <div className="payment-container">

      <h1>Payment</h1>

      <div className="payment-card">

        <h2>Select Payment Method</h2>

        <label>

          <input
            type="radio"
            checked={method==="upi"}
            onChange={()=>setMethod("upi")}
          />

          UPI Payment

        </label>

        <label>

          <input
            type="radio"
            checked={method==="card"}
            onChange={()=>setMethod("card")}
          />

          Credit / Debit Card

        </label>

        <label>

          <input
            type="radio"
            checked={method==="netbanking"}
            onChange={()=>setMethod("netbanking")}
          />

          Net Banking

        </label>

        <label>

          <input
            type="radio"
            checked={method==="wallet"}
            onChange={()=>setMethod("wallet")}
          />

          Wallet

        </label>

        <div className="total-box">

          <h3>Total Amount</h3>

          <h1>₹ {total}</h1>

        </div>

        <button onClick={handlePayment}>

          Pay Now

        </button>

      </div>

    </div>

  );

}

export default Payment;