import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getPropertyById, addFavorite } from "../services/ApiService";

function PropertyDetails() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [property, setProperty] = useState(null);

    useEffect(() => {
        loadProperty();
    }, []);

    const loadProperty = () => {

        getPropertyById(id)
            .then((response) => {
                setProperty(response.data);
            })
            .catch((error) => {
                console.error(error);
                alert("Unable to load property");
            });

    };

    const handleFavorite = () => {

        const user = JSON.parse(localStorage.getItem("user"));

        if (!user) {
            alert("Please login first.");
            navigate("/login");
            return;
        }

        const favorite = {
            userId: user.id,
            propertyId: property.id
        };

        addFavorite(favorite)
            .then(() => {
                alert("Property added to Favorites.");
            })
            .catch(() => {
                alert("Failed to add Favorite.");
            });

    };

    const handleContactOwner = () => {

        navigate("/contact-owner", {
            state: { property }
        });

    };

    if (!property) {

        return (
            <div className="container mt-5 text-center">
                <h3>Loading...</h3>
            </div>
        );

    }

    return (

        <div className="container mt-5">

            <div className="row">

                <div className="col-md-6">

                    <img
                        src={property.image}
                        alt={property.title}
                        className="img-fluid rounded shadow"
                    />

                </div>

                <div className="col-md-6">

                    <h2>{property.title}</h2>

                    <h3 className="text-success">
                        ₹ {property.price}
                    </h3>

                    <hr />

                    <p><strong>City:</strong> {property.city}</p>

                    <p><strong>Location:</strong> {property.location}</p>

                    <p><strong>Property Type:</strong> {property.propertyType}</p>

                    <p><strong>Bedrooms:</strong> {property.bedrooms}</p>

                    <p><strong>Bathrooms:</strong> {property.bathrooms}</p>

                    <p><strong>Area:</strong> {property.area} Sq.ft</p>

                    <p><strong>Owner:</strong> {property.ownerName}</p>

                    <p><strong>Phone:</strong> {property.ownerPhone}</p>

                    <hr />

                    <h5>Description</h5>

                    <p>{property.description}</p>

                    <button
                        className="btn btn-danger me-2"
                        onClick={handleFavorite}
                    >
                        ❤️ Add to Favorites
                    </button>

                    <button
                        className="btn btn-primary me-2"
                        onClick={handleContactOwner}
                    >
                        📞 Contact Owner
                    </button>

                    <button
                        className="btn btn-secondary"
                        onClick={() => navigate("/")}
                    >
                        Back
                    </button>

                </div>

            </div>

        </div>

    );

}

export default PropertyDetails;