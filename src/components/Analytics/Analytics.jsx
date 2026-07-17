import "./Analytics.css";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Filler
} from "chart.js";

import {
  Bar,
  Doughnut,
  Line,
} from "react-chartjs-2";


ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Filler
);

function Analytics() {

  const weeklyOrders = {
    labels: ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],
    datasets: [
      {
        label: "Orders",
        data: [8,12,10,15,20,18,14],
        backgroundColor: "#2563eb",
      },
    ],
  };

  const orderStatus = {
    labels: ["Completed","Pending","Cancelled"],
    datasets: [
      {
        data: [70,20,10],
        backgroundColor: [
          "#10b981",
          "#f59e0b",
          "#ef4444",
        ],
      },
    ],
  };

const spending = {
  labels: ["Jan","Feb","Mar","Apr","May","Jun"],
  datasets: [
    {
      label: "Monthly Spending",
      data: [1200,1800,1500,2500,2100,2800],
      borderColor: "#2563eb",
      backgroundColor: "#93c5fd",
      fill: true,
      tension: 0.4,
    },
  ],
};

  return (

    <div className="analytics">

      <div className="chart-card">

        <h2>Weekly Orders</h2>

        <Bar data={weeklyOrders} />

      </div>

      <div className="chart-card">

        <h2>Order Status</h2>

        <Doughnut data={orderStatus} />

      </div>

      <div className="chart-card full-width">

        <h2>Monthly Spending</h2>

        <Line data={spending} />

      </div>

    </div>

  );

}

export default Analytics;