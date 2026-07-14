import { FaCheckCircle } from "react-icons/fa";
import "./Pricing.css";

const plans = [
  {
    title: "Wash & Fold",
    price: "₹49 / Kg",
    features: [
      "Washing",
      "Folding",
      "24–48 Hours Delivery"
    ]
  },
  {
    title: "Wash & Iron",
    price: "₹69 / Kg",
    popular: true,
    features: [
      "Washing",
      "Steam Iron",
      "Doorstep Pickup",
      "24 Hours Delivery"
    ]
  },
  {
    title: "Dry Cleaning",
    price: "Starts from ₹99",
    features: [
      "Premium Fabric Care",
      "Stain Removal",
      "Quality Check"
    ]
  }
];

function Pricing() {
  return (
    <section className="pricing">
      <div className="container">

        <h2>Affordable Pricing</h2>

        <p className="pricing-subtitle">
          Choose the service that suits your needs.
        </p>

        <div className="pricing-grid">

          {plans.map((plan, index) => (

            <div
              className={`pricing-card ${
                plan.popular ? "popular" : ""
              }`}
              key={index}
            >

              {plan.popular && (
                <span className="badge">
                  Most Popular
                </span>
              )}

              <h3>{plan.title}</h3>

              <h1>{plan.price}</h1>

              <ul>

                {plan.features.map((feature, i) => (
                  <li key={i}>
                    <FaCheckCircle />
                    {feature}
                  </li>
                ))}

              </ul>

              <button>
                Book Now
              </button>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}

export default Pricing;