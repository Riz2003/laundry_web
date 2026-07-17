import "./UpcomingPickup.css";

import {
  FaTruck,
  FaCalendarAlt,
  FaClock,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaLocationArrow
} from "react-icons/fa";

function UpcomingPickup() {

  return (

    <div className="pickup-card">

      <div className="pickup-header">

        <h2>Upcoming Pickup</h2>

        <button>View Details</button>

      </div>

      <div className="pickup-body">

        <div className="pickup-item">

          <FaTruck className="pickup-icon"/>

          <span><strong>Pickup Partner :</strong> John David</span>

        </div>

        <div className="pickup-item">

          <FaCalendarAlt className="pickup-icon"/>

          <span><strong>Pickup Date :</strong> 20 July 2026</span>

        </div>

        <div className="pickup-item">

          <FaClock className="pickup-icon"/>

          <span><strong>Pickup Time :</strong> 10:00 AM</span>

        </div>

        <div className="pickup-item">

          <FaMapMarkerAlt className="pickup-icon"/>

          <span><strong>Address :</strong> 25 Anna Nagar, Chennai</span>

        </div>

        <div className="pickup-item">

          🚛 <strong>Vehicle :</strong> TN09AB1234

        </div>

      </div>

      <div className="pickup-buttons">

        <button className="call-btn">

          <FaPhoneAlt/>

          Call Rider

        </button>

        <button className="track-btn">

          <FaLocationArrow/>

          Live Tracking

        </button>

      </div>

    </div>

  );

}

export default UpcomingPickup;