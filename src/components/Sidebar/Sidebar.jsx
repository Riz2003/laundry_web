import "./Sidebar.css";
import { NavLink } from "react-router-dom";

import {
  FaTachometerAlt,
  FaShoppingBasket,
  FaClipboardList,
  FaTruck,
  FaCreditCard,
  FaMapMarkerAlt,
  FaBell,
  FaUser,
  FaCog,
  FaSignOutAlt,
  FaSoap,
} from "react-icons/fa";

function Sidebar() {
  const menuItems = [
    {
      title: "Dashboard",
      icon: <FaTachometerAlt />,
      path: "/dashboard",
    },
   {
  title: "Book Laundry",
  path: "/dashboard/book-laundry",
  icon: <FaShoppingBasket />,
},
    {
      title: "My Orders",
      icon: <FaClipboardList />,
      path: "/dashboard/orders",
    },
    {
      title: "Track Order",
      icon: <FaTruck />,
      path: "/dashboard/track-order",
    },
    {
      title: "Payments",
      icon: <FaCreditCard />,
      path: "/dashboard/payments",
    },
    {
      title: "Addresses",
      icon: <FaMapMarkerAlt />,
      path: "/dashboard/addresses",
    },
    {
      title: "Notifications",
      icon: <FaBell />,
      path: "/dashboard/notifications",
    },
    {
      title: "Profile",
      icon: <FaUser />,
      path: "/dashboard/profile",
    },
    {
      title: "Settings",
      icon: <FaCog />,
      path: "/dashboard/settings",
    },
  ];

  return (
    <aside className="sidebar">
      <div className="logo">

        <FaSoap className="logo-icon" />

        <h2>WashEase</h2>

      </div>

      <nav className="menu">

        {menuItems.map((item, index) => (
          <NavLink
            key={index}
            to={item.path}
            className={({ isActive }) =>
              isActive ? "menu-item active" : "menu-item"
            }
          >
            {item.icon}

            <span>{item.title}</span>
          </NavLink>
        ))}

      </nav>

      <div className="logout">

        <NavLink to="/login" className="menu-item">
          <FaSignOutAlt />
          <span>Logout</span>
        </NavLink>

      </div>
    </aside>
  );
}

export default Sidebar;