import {
  FaTshirt,
  FaSoap,
  FaSocks,
  FaBroom,
  FaBoxOpen,
  FaWind
} from "react-icons/fa";

import ServiceCard from "./ServiceCard";
import "./Services.css";

function Services() {

  const services = [

    {
      icon: <FaTshirt />,
      title: "Wash & Fold",
      description: "Professional washing and folding for your daily clothes."
    },

    {
      icon: <FaSoap />,
      title: "Wash & Iron",
      description: "Premium washing with steam ironing service."
    },

    {
      icon: <FaWind />,
      title: "Dry Cleaning",
      description: "Safe dry cleaning for delicate fabrics."
    },

    {
      icon: <FaSocks />,
      title: "Shoe Cleaning",
      description: "Deep cleaning for sports and casual shoes."
    },

    {
      icon: <FaBroom />,
      title: "Curtain Cleaning",
      description: "Dust removal and fabric-safe curtain cleaning."
    },

    {
      icon: <FaBoxOpen />,
      title: "Carpet Cleaning",
      description: "Professional carpet washing and stain removal."
    }

  ];

  return (

    <section className="services">

      <h2>Our Premium Services</h2>

      <p>
        Choose from our professional laundry services.
      </p>

      <div className="services-grid">

        {
          services.map((service, index) => (
            <ServiceCard
              key={index}
              icon={service.icon}
              title={service.title}
              description={service.description}
            />
          ))
        }

      </div>

    </section>

  );

}

export default Services;