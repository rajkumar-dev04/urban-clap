import { useParams, Link } from "react-router-dom";
import Services from "../Data/Services";

function ServiceDetails() {
  const { id } = useParams();

  const service = Services.find((item) => item.id === Number(id));

  if (!service) {
    return <h1 className="container mt-5">Service not found</h1>;
  }

  return (
    <div className="container mt-5">
      <div className="card details-card">
        <img
          src={service.image}
          className="card-img-top"
          alt={service.name}
          height="350"
        />

        <div className="card-body">
          <h2>{service.name}</h2>
          <p>⭐ {service.rating}</p>
          <h4>₹{service.price}</h4>
          <p>{service.description}</p>

          <Link to={`/booking/${service.id}`} className="btn btn-success">
            Continue Booking
          </Link>
        </div>
      </div>
    </div>
  );
}

export default ServiceDetails;