import { Link } from "react-router-dom";

function ServiceCard(props) {
  return (
    <div className="card service-card h-100">
      <img
        src={props.image}
        className="card-img-top"
        alt={props.name}
        height="220"
      />

      <div className="card-body">
        <h5 className="card-title">{props.name}</h5>
        <p className="card-text">⭐ {props.rating}</p>
        <p className="fw-bold">₹{props.price}</p>

        <Link to={`/service/${props.id}`} className="btn btn-primary w-100">
          Book Now
        </Link>
      </div>
    </div>
  );
}

export default ServiceCard;