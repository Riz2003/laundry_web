import { Link } from "react-router-dom";
import { FaEnvelope } from "react-icons/fa";
import "./ForgotPassword.css";

function ForgotPassword() {
  return (
    <div className="forgot-page">

      <div className="forgot-card">

        <h1>Forgot Password?</h1>

        <p>
          Enter your registered email address and we'll send you a password reset link.
        </p>

        <form>

          <div className="input-box">
            <FaEnvelope className="icon" />

            <input
              type="email"
              placeholder="Enter your email"
            />
          </div>

          <button className="reset-btn">
            Send Reset Link
          </button>

        </form>

        <div className="back-login">
          <Link to="/login">
            ← Back to Login
          </Link>
        </div>

      </div>

    </div>
  );
}

export default ForgotPassword;