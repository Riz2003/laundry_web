import "./OrderSuccess.css";
import { Link } from "react-router-dom";

function OrderSuccess() {
  return (
    <div className="success-container">

      <div className="success-card">

        <div className="success-icon">✅</div>

        <h1>Payment Successful!</h1>

        <p>Your laundry order has been placed successfully.</p>

        <h3>Order ID: #LD10245</h3>

        <Link to="/dashboard/orders">
          <button>Go to My Orders</button>
        </Link>

      </div>
    </div>
  );
}

export default OrderSuccess;