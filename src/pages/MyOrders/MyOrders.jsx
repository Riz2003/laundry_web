import "./MyOrders.css";
import { useState } from "react";
import OrderCard from "../../components/OrderCard/OrderCard";

const orderData = [
  {
    id: "LD1001",
    service: "Wash & Fold",
    date: "20 Jul 2026",
    amount: 450,
    status: "Processing",
  },
  {
    id: "LD1002",
    service: "Dry Cleaning",
    date: "18 Jul 2026",
    amount: 1200,
    status: "Completed",
  },
  {
    id: "LD1003",
    service: "Wash & Iron",
    date: "16 Jul 2026",
    amount: 300,
    status: "Pending",
  },
];

function MyOrders() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const filteredOrders = orderData.filter((order) => {
    const matchesSearch =
      order.id.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" || order.status === filter;

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="orders-page">

      <h1>My Orders</h1>

      <input
        type="text"
        placeholder="Search Order ID"
        value={search}
        onChange={(e)=>setSearch(e.target.value)}
      />

      <div className="filter-buttons">

        {["All","Pending","Processing","Completed"].map((item)=>(
          <button
            key={item}
            onClick={()=>setFilter(item)}
          >
            {item}
          </button>
        ))}

      </div>

      {filteredOrders.map((order)=>(
        <OrderCard
          key={order.id}
          order={order}
        />
      ))}

    </div>
  );
}

export default MyOrders;