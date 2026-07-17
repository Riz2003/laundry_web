

import "./ClothSelection.css";
import { useState } from "react";

import {
  FaShirt,
  FaSocks,
  FaShoePrints,
  FaBed,
  FaPlus,
  FaMinus,
} from "react-icons/fa6";

const initialItems = [
  {
    id: 1,
    name: "Shirt",
    icon: <FaShirt />,
    price: 80,
    qty: 0,
  },
  {
    id: 2,
    name: "Pant",
    icon: <FaSocks />,
    price: 100,
    qty: 0,
  },
  {
    id: 3,
    name: "Jacket",
    icon: <FaShirt />,
    price: 180,
    qty: 0,
  },
  {
    id: 4,
    name: "Bedsheet",
    icon: <FaBed />,
    price: 120,
    qty: 0,
  },
  {
    id: 5,
    name: "Blanket",
    icon: <FaBed />,
    price: 250,
    qty: 0,
  },
  {
    id: 6,
    name: "Shoes",
    icon: <FaShoePrints />,
    price: 300,
    qty: 0,
  },
];

function ClothSelection() {

  const [items, setItems] = useState(initialItems);

  const increase = (id) => {
    setItems(
      items.map((item) =>
        item.id === id
          ? { ...item, qty: item.qty + 1 }
          : item
      )
    );
  };

  const decrease = (id) => {
    setItems(
      items.map((item) =>
        item.id === id && item.qty > 0
          ? { ...item, qty: item.qty - 1 }
          : item
      )
    );
  };

  return (
    <div className="cloth-container">

      <h2>Select Clothes</h2>

      {items.map((item) => (

        <div className="cloth-card" key={item.id}>

          <div className="cloth-left">

            <div className="cloth-icon">
              {item.icon}
            </div>

            <div>

              <h3>{item.name}</h3>

              <p>₹{item.price} / Item</p>

            </div>

          </div>

          <div className="counter">

            <button onClick={() => decrease(item.id)}>
              <FaMinus />
            </button>

            <span>{item.qty}</span>

            <button onClick={() => increase(item.id)}>
              <FaPlus />
            </button>

          </div>

        </div>

      ))}

    </div>
  );
}

export default ClothSelection;