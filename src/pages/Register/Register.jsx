import { Link } from "react-router-dom";
import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaLock,
  FaEye,
  FaGoogle,
} from "react-icons/fa";
import "./Register.css";

function Register() {
  return (
    <div className="register-page">

      <div className="register-left">
        <h1>Join WashEase</h1>
        <p>
          Create your account and schedule laundry pickup in minutes.
        </p>

        <img
          src="https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?w=700"
          alt="Laundry Service"
        />
      </div>

      <div className="register-right">

        <div className="register-card">

          <h2>Create Account</h2>

          <p>Fill in your details below.</p>

          <form>

            <div className="input-box">
              <FaUser className="icon" />
              <input
                type="text"
                placeholder="Full Name"
              />
            </div>

            <div className="input-box">
              <FaEnvelope className="icon" />
              <input
                type="email"
                placeholder="Email Address"
              />
            </div>

            <div className="input-box">
              <FaPhone className="icon" />
              <input
                type="tel"
                placeholder="Phone Number"
              />
            </div>

            <div className="input-box">
              <FaLock className="icon" />
              <input
                type="password"
                placeholder="Password"
              />
              <FaEye className="eye" />
            </div>

            <div className="input-box">
              <FaLock className="icon" />
              <input
                type="password"
                placeholder="Confirm Password"
              />
              <FaEye className="eye" />
            </div>

            <div className="terms">
              <label>
                <input type="checkbox" />
                I agree to the Terms & Conditions
              </label>
            </div>

            <button className="register-btn">
              Create Account
            </button>

          </form>

          <button className="google-btn">
            <FaGoogle />
            Continue with Google
          </button>

          <div className="login-link">
            Already have an account?
            <Link to="/login"> Login</Link>
          </div>

        </div>

      </div>

    </div>
  );
}

export default Register;