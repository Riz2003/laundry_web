import { useState } from "react";
import { FaPlus, FaMinus } from "react-icons/fa";
import "./FAQ.css";

const faqData = [
  {
    question: "How do I book a laundry service?",
    answer:
      "Click the Book Now button, choose your laundry service, select a pickup date and time, then confirm your booking."
  },
  {
    question: "What are your pickup and delivery timings?",
    answer:
      "We offer pickup and delivery from 8:00 AM to 9:00 PM, seven days a week."
  },
  {
    question: "How long does the laundry process take?",
    answer:
      "Most orders are completed within 24 to 48 hours depending on the selected service."
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept UPI, Credit Cards, Debit Cards, Net Banking and Cash on Delivery."
  },
  {
    question: "Can I track my order?",
    answer:
      "Yes. After placing your order, you can track the pickup, washing process and delivery from your dashboard."
  },
  {
    question: "What if my clothes are damaged?",
    answer:
      "Our quality team carefully handles every garment. If any issue occurs, please contact our support team immediately."
  }
];

function FAQ() {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="faq">
      <div className="container">
        <h2>Frequently Asked Questions</h2>
        <p>Find answers to the most common questions about our laundry services.</p>

        {faqData.map((item, index) => (
          <div className="faq-item" key={index}>
            <div
              className="faq-question"
              onClick={() => toggleFAQ(index)}
            >
              <h3>{item.question}</h3>

              {activeIndex === index ? (
                <FaMinus />
              ) : (
                <FaPlus />
              )}
            </div>

            {activeIndex === index && (
              <div className="faq-answer">
                <p>{item.answer}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

export default FAQ;