import "./ServiceSelection.css";
import { useState } from "react";


import {
  FaShirt,
  FaSocks,
  FaShoePrints,
  FaBed,
  FaPlus,
  FaMinus,
} from "react-icons/fa6";

const services = [
  {
    id: 1,
    title: "Wash & Fold",
    price: "₹80/kg",
    icon: <FaShirt />,
  },
  {
    id: 2,
    title: "Wash & Iron",
    price: "₹120/kg",
    icon: <FaShirt />,
  },
  {
    id: 3,
    title: "Dry Cleaning",
    price: "₹150/item",
    icon: <FaBed />,
  },
  {
    id: 4,
    title: "Shoe Cleaning",
    price: "₹250/pair",
    icon: <FaShoePrints />,
  },
];
function ServiceSelection() {
  const [selected, setSelected] = useState(1);

  return (
    <div className="service-selection">

      <h2>Select Laundry Service</h2>

      <div className="service-grid">

        {services.map((service) => (

          <div
            key={service.id}
            className={
              selected === service.id
                ? "service-card active"
                : "service-card"
            }
            onClick={() => setSelected(service.id)}
          >

            <div className="service-icon">

              {service.icon}

            </div>

            <h3>{service.title}</h3>

            <p>{service.price}</p>

          </div>

        ))}

      </div>

    </div>
  );
}

export default ServiceSelection;