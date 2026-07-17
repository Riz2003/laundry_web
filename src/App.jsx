import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home/Home";
import Login from "./pages/Login/Login";
import Register from "./pages/Register/Register";
import ForgotPassword from "./pages/ForgotPassword/ForgotPassword";

import Dashboard from "./pages/Dashboard/Dashboard";
import DashboardHome from "./pages/DashboardHome/DashboardHome";
import OrderDetails from "./pages/OrderDetails/OrderDetails";

import BookLaundry from "./pages/BookLaundry/BookLaundry";
import Payments from "./pages/Payments/Payment";
import Orders from "./pages/MyOrders/MyOrders";
import OrderTracking from "./pages/OrderTracking/OrderTracking";

function App() {
  return (
    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />} />
         <Route path="/register" element={<Register />} />

        <Route
          path="/forgot-password"
          element={<ForgotPassword />}
        />

        <Route path="/dashboard" element={<Dashboard />}>

          {/* Dashboard Home */}
          <Route index element={<DashboardHome />} />

          {/* Child Pages */}
          <Route path="book-laundry" element={<BookLaundry />} />

          <Route path="orders" element={<Orders />} />
          <Route
    path="/dashboard/orders/:id"
    element={<OrderDetails />} />

     <Route
          path="/dashboard/track-order/:id"
          element={<OrderTracking />}
        />

          <Route path="payments" element={<Payments />} />

        </Route>

      </Routes>

    </BrowserRouter>
  );
}

export default App;