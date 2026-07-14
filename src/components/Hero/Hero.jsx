import "./Hero.css";

function Hero() {
  return (
    <section className="hero">

      <div className="hero-left">

        <h1>
          Professional
          <span> Laundry </span>
          Service
        </h1>

        <p>
          Doorstep Pickup and Delivery for Washing,
          Dry Cleaning and Ironing.
        </p>

        <div className="hero-buttons">

          <button className="book-btn">
            Book Now
          </button>

          <button className="track-btn">
            Track Order
          </button>

        </div>

      </div>

      <div className="hero-right">

        <img
          src="https://images.unsplash.com/photo-1517677208171-0bc6725a3e60?w=700"
          alt="Laundry"
        />

      </div>

    </section>
  );
}

export default Hero;