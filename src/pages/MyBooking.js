import { useEffect, useState } from "react";

function MyBooking() {
  const [booking, setBooking] = useState(null);

  useEffect(() => {
    const savedBooking = JSON.parse(
      localStorage.getItem("booking")
    );

    setBooking(savedBooking);
  }, []);

  return (
    <div className="container mt-5">
      <h1>My Bookings</h1>

      {booking ? (
        <div className="card p-3 mt-3">
          <h3>{booking.name}</h3>
          <p>📞 {booking.phone}</p>
          <p>🏠 {booking.address}</p>
        </div>
      ) : (
        <h4>No Bookings Found</h4>
      )}
    </div>
  );
}

export default MyBooking;