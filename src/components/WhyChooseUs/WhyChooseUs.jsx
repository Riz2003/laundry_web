
import {
  FaTruck,
  FaClock,
  FaLeaf,
  FaMoneyBillWave,
  FaShieldAlt,
  FaHeadset,
} from "react-icons/fa";

import "./WhyChooseUs.css";

const features = [
  {
    icon: <FaTruck />,
    title: "Free Pickup & Delivery",
    description: "Doorstep pickup and delivery at your preferred time.",
  },
  {
    icon: <FaClock />,
    title: "Same Day Service",
    description: "Express laundry service for urgent orders.",
  },
  {
    icon: <FaMoneyBillWave />,
    title: "Affordable Pricing",
    description: "Transparent pricing with no hidden charges.",
  },
  {
    icon: <FaLeaf />,
    title: "Eco-Friendly Cleaning",
    description: "Safe detergents that protect your clothes and nature.",
  },
  {
    icon: <FaShieldAlt />,
    title: "Quality Guarantee",
    description: "Professional handling with strict quality checks.",
  },
  {
    icon: <FaHeadset />,
    title: "24/7 Support",
    description: "Friendly customer support whenever you need help.",
  },
];

function WhyChooseUs() {
  return (
    <section className="why">
      <h2>Why Choose WashEase?</h2>
      <p>Your trusted laundry partner for every wash.</p>

      <div className="why-grid">
        {features.map((item, index) => (
          <div className="why-card" key={index}>
            <div className="why-icon">{item.icon}</div>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default WhyChooseUs;