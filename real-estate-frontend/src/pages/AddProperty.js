import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addProperty } from "../services/ApiService";

function AddProperty() {

    const navigate = useNavigate();

    const [property, setProperty] = useState({
        title: "",
        description: "",
        price: "",
        city: "",
        location: "",
        bedrooms: "",
        bathrooms: "",
        area: "",
        propertyType: "",
        ownerName: "",
        ownerPhone: "",
        image: ""
    });

    const handleChange = (e) => {
        setProperty({
            ...property,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {

        e.preventDefault();

        addProperty(property)
            .then(() => {

                alert("Property Added Successfully");

                navigate("/admin");

            })
            .catch(() => {

                alert("Failed to Add Property");

            });

    };

    return (

        <div className="container mt-5">

            <div className="card shadow">

                <div className="card-header bg-success text-white">

                    <h3>Add Property</h3>

                </div>

                <div className="card-body">

                    <form onSubmit={handleSubmit}>

                        <div className="row">

                            <div className="col-md-6 mb-3">
                                <label>Property Title</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    name="title"
                                    value={property.title}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="col-md-6 mb-3">
                                <label>Price</label>
                                <input
                                    type="number"
                                    className="form-control"
                                    name="price"
                                    value={property.price}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="col-md-6 mb-3">
                                <label>City</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    name="city"
                                    value={property.city}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="col-md-6 mb-3">
                                <label>Location</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    name="location"
                                    value={property.location}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="col-md-6 mb-3">
                                <label>Property Type</label>
                                <select
                                    className="form-control"
                                    name="propertyType"
                                    value={property.propertyType}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">Select</option>
                                    <option value="Apartment">Apartment</option>
                                    <option value="Villa">Villa</option>
                                    <option value="House">House</option>
                                    <option value="Plot">Plot</option>
                                </select>
                            </div>

                            <div className="col-md-3 mb-3">
                                <label>Bedrooms</label>
                                <input
                                    type="number"
                                    className="form-control"
                                    name="bedrooms"
                                    value={property.bedrooms}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="col-md-3 mb-3">
                                <label>Bathrooms</label>
                                <input
                                    type="number"
                                    className="form-control"
                                    name="bathrooms"
                                    value={property.bathrooms}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="col-md-6 mb-3">
                                <label>Area (Sq.ft)</label>
                                <input
                                    type="number"
                                    className="form-control"
                                    name="area"
                                    value={property.area}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="col-md-6 mb-3">
                                <label>Owner Name</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    name="ownerName"
                                    value={property.ownerName}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="col-md-6 mb-3">
                                <label>Owner Phone</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    name="ownerPhone"
                                    value={property.ownerPhone}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="col-md-12 mb-3">
                                <label>Image URL</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    name="image"
                                    value={property.image}
                                    onChange={handleChange}
                                    placeholder="https://example.com/image.jpg"
                                />
                            </div>

                            <div className="col-md-12 mb-3">
                                <label>Description</label>
                                <textarea
                                    className="form-control"
                                    rows="5"
                                    name="description"
                                    value={property.description}
                                    onChange={handleChange}
                                    required
                                ></textarea>
                            </div>

                        </div>

                        <button className="btn btn-success me-2">
                            Save Property
                        </button>

                        <button
                            type="button"
                            className="btn btn-secondary"
                            onClick={() => navigate("/admin")}
                        >
                            Cancel
                        </button>

                    </form>

                </div>

            </div>

        </div>

    );
}

export default AddProperty;