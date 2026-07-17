import "./NotificationPanel.css";

import {
  FaCheckCircle,
  FaBoxOpen,
  FaSoap,
  FaTruck,
} from "react-icons/fa";

const notifications = [
  {
    title: "Pickup Confirmed",
    message: "Your pickup is scheduled for today at 10:00 AM.",
    time: "2 min ago",
    icon: <FaCheckCircle />,
    color: "#10b981",
  },
  {
    title: "Laundry Received",
    message: "Your clothes have reached the laundry center.",
    time: "30 min ago",
    icon: <FaBoxOpen />,
    color: "#2563eb",
  },
  {
    title: "Washing Completed",
    message: "Your clothes are ready for ironing.",
    time: "1 hour ago",
    icon: <FaSoap />,
    color: "#f59e0b",
  },
  {
    title: "Out For Delivery",
    message: "Your order is on the way.",
    time: "Yesterday",
    icon: <FaTruck />,
    color: "#8b5cf6",
  },
];

function NotificationPanel() {
  return (
    <div className="notification-panel">

      <div className="notification-header">

        <h2>Notifications</h2>

        <button>View All</button>

      </div>

      {notifications.map((item, index) => (

        <div className="notification-item" key={index}>

          <div
            className="notification-icon"
            style={{ background: item.color }}
          >
            {item.icon}
          </div>

          <div className="notification-content">

            <h4>{item.title}</h4>

            <p>{item.message}</p>

          </div>

          <span className="notification-time">
            {item.time}
          </span>

        </div>

      ))}

    </div>
  );
}

export default NotificationPanel;