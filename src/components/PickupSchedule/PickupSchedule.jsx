import "./PickupSchedule.css";
import { useState } from "react";

function PickupSchedule() {

  const [address, setAddress] = useState("home");

  return (

    <div className="pickup-container">

      <h2>Pickup & Delivery Details</h2>

      <div className="address-section">

        <h3>Pickup Address</h3>

        <label className="address-card">

          <input
            type="radio"
            value="home"
            checked={address === "home"}
            onChange={(e) => setAddress(e.target.value)}
          />

          <div>

            <strong>Home</strong>

            <p>25 Anna Nagar, Chennai</p>

          </div>

        </label>

        <label className="address-card">

          <input
            type="radio"
            value="office"
            checked={address === "office"}
            onChange={(e) => setAddress(e.target.value)}
          />

          <div>

            <strong>Office</strong>

            <p>OMR, Chennai</p>

          </div>

        </label>

        <button className="add-address">

          + Add New Address

        </button>

      </div>

      <div className="schedule-grid">

        <div>

          <label>Pickup Date</label>

          <input type="date"/>

        </div>

        <div>

          <label>Pickup Time</label>

          <select>

            <option>08:00 - 10:00</option>

            <option>10:00 - 12:00</option>

            <option>12:00 - 02:00</option>

            <option>02:00 - 04:00</option>

            <option>04:00 - 06:00</option>

          </select>

        </div>

        <div>

          <label>Delivery Date</label>

          <input type="date"/>

        </div>

      </div>

      <div className="notes">

        <label>Special Instructions</label>

        <textarea
          rows="4"
          placeholder="Leave at security if unavailable..."
        />

      </div>

      <button className="continue-btn">

        Continue

      </button>

    </div>

  );

}

export default PickupSchedule;