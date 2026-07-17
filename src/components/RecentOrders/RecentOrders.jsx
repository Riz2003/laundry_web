import "./RecentOrders.css";

const orders = [
  {
    id: "#1001",
    service: "Wash & Fold",
    pickup: "15 Jul 2026",
    delivery: "16 Jul 2026",
    amount: "₹250",
    status: "Processing",
  },
  {
    id: "#1002",
    service: "Dry Cleaning",
    pickup: "13 Jul 2026",
    delivery: "15 Jul 2026",
    amount: "₹450",
    status: "Completed",
  },
  {
    id: "#1003",
    service: "Wash & Iron",
    pickup: "12 Jul 2026",
    delivery: "13 Jul 2026",
    amount: "₹180",
    status: "Pending",
  },
];

function RecentOrders() {
  return (
    <div className="recent-orders">

      <div className="orders-header">
        <h2>Recent Orders</h2>
        <button>View All</button>
      </div>

      <table>

        <thead>

          <tr>
            <th>Order ID</th>
            <th>Service</th>
            <th>Pickup</th>
            <th>Delivery</th>
            <th>Amount</th>
            <th>Status</th>
            <th>Action</th>
          </tr>

        </thead>

        <tbody>

          {orders.map((order) => (

            <tr key={order.id}>

              <td>{order.id}</td>

              <td>{order.service}</td>

              <td>{order.pickup}</td>

              <td>{order.delivery}</td>

              <td>{order.amount}</td>

              <td>
                <span className={`status ${order.status.toLowerCase()}`}>
                  {order.status}
                </span>
              </td>

              <td>
                <button className="view-btn">
                  View
                </button>
              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}

export default RecentOrders;