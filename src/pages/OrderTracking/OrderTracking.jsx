import "./OrderTracking.css";
import {
  FaCheckCircle,
  FaCircle,
  FaPhoneAlt,
  FaComments,
  FaMotorcycle,
} from "react-icons/fa";

const trackingSteps = [
  { title: "Pickup Confirmed", completed: true },
  { title: "Rider Assigned", completed: true },
  { title: "Laundry Received", completed: true },
  { title: "Washing", completed: true },
  { title: "Ironing", completed: true },
  { title: "Packing", completed: false },
  { title: "Out For Delivery", completed: false },
  { title: "Delivered", completed: false },
];

function OrderTracking() {
  return (
    <div className="tracking-page">

      <div className="tracking-header">

        <h1>Track Order</h1>

        <p>Order ID : <strong>LD1001</strong></p>

        <h3>
          Estimated Delivery
        </h3>

        <p>22 July 2026 • 06:00 PM</p>

      </div>

      <div className="timeline">

        {trackingSteps.map((step, index) => (

          <div className="timeline-item" key={index}>

            <div className="timeline-icon">

              {step.completed ? (
                <FaCheckCircle className="done"/>
              ) : (
                <FaCircle className="pending"/>
              )}

            </div>

            <div>

              <h3>{step.title}</h3>

            </div>

          </div>

        ))}

      </div>

      <div className="partner-card">

        <h2>

          <FaMotorcycle />

          Delivery Partner

        </h2>

        <p><strong>Name :</strong> Rahul Kumar</p>

        <p><strong>Rating :</strong> ⭐ 4.9</p>

        <p><strong>Vehicle :</strong> TN09AB1234</p>

        <div className="partner-buttons">

          <button>

            <FaPhoneAlt />

            Call

          </button>

          <button>

            <FaComments />

            Chat

          </button>

        </div>

      </div>

    </div>
  );
}

export default OrderTracking;