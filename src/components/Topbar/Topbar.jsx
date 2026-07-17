import "./Topbar.css";
import { FaBars } from "react-icons/fa";

<FaBars
className="menu-btn"
onClick={() => setOpen(true)}
/>
import {
  FaBell,
  FaSearch,
  FaMoon,
  FaEnvelope,
  FaUserCircle
} from "react-icons/fa";

function Topbar() {
  return (
    <header className="topbar">

      <div className="search-box">

        <FaSearch />

        <input
          type="text"
          placeholder="Search orders..."
        />

      </div>

      <div className="topbar-right">

        <button className="icon-btn">
          <FaEnvelope />
          <span className="badge">2</span>
        </button>

        <button className="icon-btn">
          <FaBell />
          <span className="badge">5</span>
        </button>

        <button className="icon-btn">
          <FaMoon />
        </button>

        <div className="profile">

          <FaUserCircle className="profile-icon"/>

          <div>

            <h4>Mohamed Rizwan</h4>

            <small>Customer</small>

          </div>

        </div>

      </div>

    </header>
  );
}

export default Topbar;