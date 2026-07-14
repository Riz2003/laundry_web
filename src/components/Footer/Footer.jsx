import "./Footer.css";

import {
    FaFacebook,
    FaInstagram,
    FaTwitter,
    FaLinkedin,
    FaPhoneAlt,
    FaEnvelope,
    FaMapMarkerAlt
} from "react-icons/fa";

function Footer() {

    return (

        <footer className="footer">

            <div className="footer-container">

                <div className="footer-box">

                    <h2>WashEase</h2>

                    <p>
                        Professional Laundry &
                        Dry Cleaning Service with
                        Doorstep Pickup and Delivery.
                    </p>

                    <div className="contact-item">

                        <FaMapMarkerAlt />

                        Chennai, Tamil Nadu

                    </div>

                    <div className="contact-item">

                        <FaPhoneAlt />

                        +91 9876543210

                    </div>

                    <div className="contact-item">

                        <FaEnvelope />

                        support@washease.com

                    </div>

                </div>

                <div className="footer-box">

                    <h3>Quick Links</h3>

                    <ul>

                        <li>Home</li>

                        <li>Services</li>

                        <li>Pricing</li>

                        <li>About</li>

                        <li>Contact</li>

                    </ul>

                </div>

                <div className="footer-box">

                    <h3>Our Services</h3>

                    <ul>

                        <li>Wash & Fold</li>

                        <li>Wash & Iron</li>

                        <li>Dry Cleaning</li>

                        <li>Shoe Cleaning</li>

                        <li>Curtain Cleaning</li>

                    </ul>

                </div>

                <div className="footer-box">

                    <h3>Follow Us</h3>

                    <div className="social-icons">

                        <FaFacebook />

                        <FaInstagram />

                        <FaTwitter />

                        <FaLinkedin />

                    </div>

                </div>

            </div>

            <div className="footer-bottom">

                © 2026 WashEase Laundry.
                All Rights Reserved.

            </div>

        </footer>

    )

}

export default Footer;