import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import { contactOwner } from "../services/ApiService";

function ContactOwner() {

    const location = useLocation();
    const navigate = useNavigate();

    const property = location.state?.property;

    const [contact, setContact] = useState({
        name: "",
        email: "",
        message: "",
        propertyId: property?.id
    });

    const handleChange = (e) => {
        setContact({
            ...contact,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {

        e.preventDefault();

        contactOwner(contact)
            .then(() => {

                alert("Message Sent Successfully");

                navigate("/");

            })
            .catch(() => {

                alert("Failed to Send Message");

            });

    };

    return (

        <div className="container mt-5">

            <div className="row justify-content-center">

                <div className="col-md-7">

                    <div className="card shadow">

                        <div className="card-header bg-primary text-white">

                            <h3>Contact Owner</h3>

                        </div>

                        <div className="card-body">

                            <h5 className="mb-3">

                                Property :
                                <span className="text-success">

                                    {property?.title}

                                </span>

                            </h5>

                            <form onSubmit={handleSubmit}>

                                <div className="mb-3">

                                    <label>Name</label>

                                    <input
                                        type="text"
                                        className="form-control"
                                        name="name"
                                        value={contact.name}
                                        onChange={handleChange}
                                        required
                                    />

                                </div>

                                <div className="mb-3">

                                    <label>Email</label>

                                    <input
                                        type="email"
                                        className="form-control"
                                        name="email"
                                        value={contact.email}
                                        onChange={handleChange}
                                        required
                                    />

                                </div>

                                <div className="mb-3">

                                    <label>Message</label>

                                    <textarea
                                        className="form-control"
                                        rows="5"
                                        name="message"
                                        value={contact.message}
                                        onChange={handleChange}
                                        required
                                    ></textarea>

                                </div>

                                <button
                                    className="btn btn-success me-2"
                                >
                                    Send Message
                                </button>

                                <button
                                    type="button"
                                    className="btn btn-secondary"
                                    onClick={() => navigate(-1)}
                                >
                                    Cancel
                                </button>

                            </form>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default ContactOwner;