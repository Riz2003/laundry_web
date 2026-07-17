import "./OrderCard.css";
import { useNavigate } from "react-router-dom";

function OrderCard({ order }) {

  const navigate = useNavigate();

  return (

    <div className="order-card">

      <div className="order-info">

        <h2>{order.id}</h2>

        <p>{order.service}</p>

        <p>{order.date}</p>

      </div>

      <div className="order-status">

        <h3>₹ {order.amount}</h3>

        <span className={order.status.toLowerCase()}>
          {order.status}
        </span>

      </div>

      <div className="actions">

        <button
          onClick={() => navigate(`/dashboard/orders/${order.id}`)}
        >
          View
        </button>

        <button
onClick={() =>
navigate(`/dashboard/track-order/${order.id}`)
}
>
Track
</button>

        <button>
          Invoice
        </button>

      </div>

    </div>

  );
}

export default OrderCard;