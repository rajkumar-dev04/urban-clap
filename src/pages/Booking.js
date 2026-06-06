import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Services from "../Data/Services";

function Booking() {
  const { id } = useParams();
  const navigate = useNavigate();

  const service = Services.find((item) => item.id === Number(id));

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const booking = {
      id: Date.now(),
      serviceName: service.name,
      price: service.price,
      name,
      phone,
      address
    };

    const oldBookings = JSON.parse(localStorage.getItem("bookings")) || [];
    oldBookings.push(booking);

    localStorage.setItem("bookings", JSON.stringify(oldBookings));

    alert("Booking Confirmed!");
    navigate("/bookings");
  };

  if (!service) {
    return <h1 className="container mt-5">Service not found</h1>;
  }

  return (
    <div className="container mt-5">
      <h1>Book {service.name}</h1>

      <form onSubmit={handleSubmit} className="booking-form mt-4">
        <div className="mb-3">
          <label className="form-label">Full Name</label>
          <input
            type="text"
            className="form-control"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Phone Number</label>
          <input
            type="text"
            className="form-control"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Address</label>
          <textarea
            className="form-control"
            required
            value={address}
            onChange={(e) => setAddress(e.target.value)}
          ></textarea>
        </div>

        <button className="btn btn-success">Confirm Booking</button>
      </form>
    </div>
  );
}

export default Booking;