import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "../pages/Home/Home";
import Login from "../pages/Login/Login";
import Register from "../pages/Register/Register";
import ForgotPassword from "../pages/ForgotPassword/ForgotPassword";
import Dashboard from "../pages/Dashboard/Dashboard";
import BookLaundry from "../pages/BookLaundry/BookLaundry";
import OrderDetails from "./pages/OrderDetails/OrderDetails";
import OrderTracking from "./pages/OrderTracking/OrderTracking";


function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />}/>
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/dashboard/*" element={<Dashboard />} />
        <Route path="/book-laundry" element={<BookLaundry />} />
        <Route path="/order-details" element={<OrderDetails />} />
        <Route path="/dashboard/track-order/:id" element={<OrderTracking/>}/>
      </Routes>

    </BrowserRouter>
  );
}

export default AppRoutes;