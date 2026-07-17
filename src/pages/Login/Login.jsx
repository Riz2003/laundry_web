import { Link } from "react-router-dom";
import { FaEnvelope, FaLock, FaEye, FaGoogle } from "react-icons/fa";
import "./Login.css";

function Login() {
  return (
    <div className="login-page">

      {/* Left Section */}
      <div className="login-left">

        <h1>WashEase Laundry</h1>

        <p>
          Doorstep Pickup • Premium Cleaning • Fast Delivery
        </p>

        <img
          src="https://images.unsplash.com/photo-1517677208171-0bc6725a3e60?w=700"
          alt="Laundry"
        />

      </div>

      {/* Right Section */}

      <div className="login-right">

        <div className="login-card">

          <h2>Welcome Back 👋</h2>

          <p>Login to continue</p>

          <form>

            <div className="input-box">

              <FaEnvelope className="icon"/>

              <input
                type="email"
                placeholder="Email Address"
              />

            </div>

            <div className="input-box">

              <FaLock className="icon"/>

              <input
                type="password"
                placeholder="Password"
              />

              <FaEye className="eye"/>

            </div>

            <div className="options">

              <label>

                <input type="checkbox"/>

                Remember Me

              </label>

              <Link to="/forgot-password">

                Forgot Password?

              </Link>

            </div>

            <button className="login-btn">

              Login

            </button>

          </form>

          <button className="google-btn">

            <FaGoogle />

            Continue with Google

          </button>

          <div className="register-link">

            Don't have an account?

            <Link to="/register">

              Register

            </Link>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Login;