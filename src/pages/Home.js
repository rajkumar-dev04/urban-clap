import { Link } from "react-router-dom";

function Home() {
  return (
    <div>
      <section className="hero-section">
        <div className="container text-center">
          <h1>Book Trusted Home Services</h1>
          <p>AC Repair, Cleaning, Electrician and more at your doorstep.</p>

          <Link to="/services" className="btn btn-light btn-lg mt-3">
            Explore Services
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Home;