import {
  FaCalendarCheck,
  FaTruckPickup,
  FaSoap,
  FaHome,
} from "react-icons/fa";

import "./HowItWorks.css";

const steps = [
  {
    icon: <FaCalendarCheck />,
    title: "Book Online",
    description:
      "Choose your laundry service and schedule a pickup in just a few clicks.",
  },
  {
    icon: <FaTruckPickup />,
    title: "Pickup Clothes",
    description:
      "Our delivery partner collects your clothes from your doorstep.",
  },
  {
    icon: <FaSoap />,
    title: "Wash & Care",
    description:
      "We wash, dry clean, iron, and perform a quality check before delivery.",
  },
  {
    icon: <FaHome />,
    title: "Deliver Home",
    description:
      "Fresh, clean clothes are delivered safely to your address.",
  },
];

function HowItWorks() {
  return (
    <section className="how-it-works">
      <div className="container">
        <h2>How It Works</h2>
        <p className="subtitle">
          A simple and convenient 4-step laundry process.
        </p>

        <div className="steps-grid">
          {steps.map((step, index) => (
            <div className="step-card" key={index}>
              <div className="step-number">{index + 1}</div>

              <div className="step-icon">
                {step.icon}
              </div>

              <h3>{step.title}</h3>

              <p>{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;