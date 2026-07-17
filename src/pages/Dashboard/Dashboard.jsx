import Sidebar from "../../components/Sidebar/Sidebar";
import Topbar from "../../components/Topbar/Topbar";

import { Outlet } from "react-router-dom";

import "./Dashboard.css";

function Dashboard() {

  return (

    <div className="dashboard">

      <Sidebar />

      <div className="dashboard-content">

        <Topbar />

        <Outlet />

      </div>

    </div>

  );

}

export default Dashboard;