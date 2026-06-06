import Services from "../Data/Services";
import ServiceCard from "../components/ServiceCard";

function Service() {
  return (
    <div className="container mt-5">
      <h1 className="mb-4 text-center">Our Services</h1>

      <div className="row">
        {Services.map((service) => {
          return (
            <div className="col-md-4 mb-4" key={service.id}>
              <ServiceCard
                id={service.id}
                name={service.name}
                price={service.price}
                rating={service.rating}
                image={service.image}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Service;