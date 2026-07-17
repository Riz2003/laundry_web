import "./ProfileSummary.css";
import { FaUserCircle, FaEnvelope, FaPhone, FaMapMarkerAlt, FaWallet, FaStar } from "react-icons/fa";

function ProfileSummary() {

  const user = {
    name: "Mohamed Rizwan",
    membership: "Premium Member",
    email: "rizwan@gmail.com",
    phone: "+91 9876543210",
    address: "Anna Nagar, Chennai",
    wallet: "₹1,250",
    points: "350",
  };

  return (
    <div className="profile-summary">

      <div className="profile-header">

        <FaUserCircle className="profile-avatar" />

        <h2>{user.name}</h2>

        <span>{user.membership}</span>

      </div>

      <div className="profile-details">

        <p><FaEnvelope /> {user.email}</p>

        <p><FaPhone /> {user.phone}</p>

        <p><FaMapMarkerAlt /> {user.address}</p>

        <p><FaWallet /> Wallet : {user.wallet}</p>

        <p><FaStar /> Reward Points : {user.points}</p>

      </div>

      <div className="profile-buttons">

        <button className="edit-btn">
          Edit Profile
        </button>

        <button className="view-btn">
          View Profile
        </button>

      </div>

    </div>
  );
}

export default ProfileSummary;