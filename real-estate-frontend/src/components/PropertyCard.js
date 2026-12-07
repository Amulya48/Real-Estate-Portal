import { Link } from "react-router-dom";

function PropertyCard({ property }) {

    const defaultImage =
        "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800";

    return (

        <div className="card shadow h-100">

            <img
    src={`/images/${property.image}`}
    className="card-img-top"
    alt={property.title}
    style={{ height: "220px", objectFit: "cover" }}
/>

            <div className="card-body">

                <h5 className="card-title">
                    {property.title}
                </h5>

                <h4 className="text-success">
                    ₹ {property.price}
                </h4>

                <p className="mb-1">
                    <strong>📍 City:</strong> {property.city}
                </p>

                <p className="mb-1">
                    <strong>🏠 Location:</strong> {property.location}
                </p>

                <p className="mb-1">
                    <strong>🏢 Type:</strong> {property.propertyType}
                </p>

                <p className="mb-1">
                    <strong>🛏 Bedrooms:</strong> {property.bedrooms}
                </p>

                <p className="mb-1">
                    <strong>🛁 Bathrooms:</strong> {property.bathrooms}
                </p>

                <p className="mb-3">
                    <strong>📐 Area:</strong> {property.area} Sq.ft
                </p>

                <div className="d-grid">

                    <Link
    to={`/property/${property.id}`}
    className="btn btn-primary w-100"
>
    View Details
</Link>

                </div>

            </div>

        </div>

    );

}

export default PropertyCard;