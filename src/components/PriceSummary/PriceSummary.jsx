import "./PriceSummary.css";
import { useState } from "react";

function PriceSummary() {

  const subtotal = 950;
  const pickupCharge = 50;
  const gst = Math.round((subtotal + pickupCharge) * 0.18);

  const [coupon, setCoupon] = useState("");
  const [discount, setDiscount] = useState(0);

  const applyCoupon = () => {

    if (coupon.toUpperCase() === "SAVE100") {
      setDiscount(100);
      alert("Coupon Applied Successfully");
    } else {
      setDiscount(0);
      alert("Invalid Coupon");
    }

  };

  const grandTotal =
    subtotal +
    pickupCharge +
    gst -
    discount;

  return (

    <div className="summary-card">

      <h2>🧾 Order Summary</h2>

      <div className="summary-row">

        <span>Wash & Fold (5 Kg)</span>

        <span>₹400</span>

      </div>

      <div className="summary-row">

        <span>Dry Cleaning (2 Items)</span>

        <span>₹300</span>

      </div>

      <div className="summary-row">

        <span>Shoe Cleaning (1 Pair)</span>

        <span>₹250</span>

      </div>

      <hr />

      <div className="summary-row">

        <span>Subtotal</span>

        <span>₹{subtotal}</span>

      </div>

      <div className="summary-row">

        <span>Pickup Charge</span>

        <span>₹{pickupCharge}</span>

      </div>

      <div className="summary-row">

        <span>GST (18%)</span>

        <span>₹{gst}</span>

      </div>

      <div className="summary-row discount">

        <span>Discount</span>

        <span>-₹{discount}</span>

      </div>

      <hr />

      <div className="summary-row total">

        <span>Grand Total</span>

        <span>₹{grandTotal}</span>

      </div>

      <div className="coupon">

        <input
          type="text"
          placeholder="Coupon Code"
          value={coupon}
          onChange={(e) => setCoupon(e.target.value)}
        />

        <button onClick={applyCoupon}>
          Apply
        </button>

      </div>

      <button className="payment-btn">

        Proceed To Payment

      </button>

    </div>

  );

}

export default PriceSummary;