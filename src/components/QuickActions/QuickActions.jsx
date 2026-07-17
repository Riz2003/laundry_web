import "./QuickActions.css";
import { useNavigate } from "react-router-dom";

import {
  FaTshirt,
  FaClipboardList,
  FaTruck,
  FaCreditCard
} from "react-icons/fa";

function QuickActions() {

  const navigate = useNavigate();

  const actions = [
    {
      title: "Book Laundry",
      icon: <FaTshirt />,
      color: "#2563eb",
      path: "/dashboard/book-laundry",
    },
    {
      title: "My Orders",
      icon: <FaClipboardList />,
      color: "#10b981",
      path: "/dashboard/orders",
    },
    {
      title: "Track Order",
      icon: <FaTruck />,
      color: "#f59e0b",
      path: "/dashboard/track-order",
    },
    {
      title: "Payments",
      icon: <FaCreditCard />,
      color: "#8b5cf6",
      path: "/dashboard/payments",
    },
  ];

  return (
    <div className="quick-actions">

      <h2>Quick Actions</h2>

      <div className="action-grid">

        {actions.map((item, index) => (

          <div
            key={index}
            className="action-card"
            onClick={() => navigate(item.path)}
          >

            <div
              className="action-icon"
              style={{ background: item.color }}
            >
              {item.icon}
            </div>

            <h3>{item.title}</h3>

          </div>

        ))}

      </div>

    </div>
  );
}

export default QuickActions;