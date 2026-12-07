import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

function AdminDashboard() {

    const [properties, setProperties] = useState([]);

    useEffect(() => {
        loadProperties();
    }, []);

    const loadProperties = () => {
        axios.get("http://localhost:8081/api/properties")
            .then((response) => {
                setProperties(response.data);
            })
            .catch((error) => {
                console.log(error);
            });
    };

    const deleteProperty = (id) => {

        if (window.confirm("Are you sure you want to delete this property?")) {

            axios.delete(`http://localhost:8081/api/properties/${id}`)
                .then(() => {
                    alert("Property Deleted Successfully");
                    loadProperties();
                })
                .catch(() => {
                    alert("Unable to Delete Property");
                });

        }
    };

    return (

        <div className="container mt-5">

            <div className="d-flex justify-content-between align-items-center mb-4">

                <h2>Admin Dashboard</h2>

                <Link
                    to="/add-property"
                    className="btn btn-success"
                >
                    + Add Property
                </Link>

            </div>

            <table className="table table-bordered table-striped">

                <thead className="table-dark">

                    <tr>

                        <th>ID</th>
                        <th>Image</th>
                        <th>Title</th>
                        <th>City</th>
                        <th>Price</th>
                        <th>Actions</th>

                    </tr>

                </thead>

                <tbody>

                    {

                        properties.map((property) => (

                            <tr key={property.id}>

                                <td>{property.id}</td>

                                <td>

                                    <img
                                        src={property.image}
                                        alt=""
                                        width="100"
                                        height="70"
                                    />

                                </td>

                                <td>{property.title}</td>

                                <td>{property.city}</td>

                                <td>₹ {property.price}</td>

                                <td>

                                    <Link
                                        to={`/edit-property/${property.id}`}
                                        className="btn btn-warning btn-sm me-2"
                                    >
                                        Edit
                                    </Link>

                                    <button
                                        className="btn btn-danger btn-sm"
                                        onClick={() => deleteProperty(property.id)}
                                    >
                                        Delete
                                    </button>

                                </td>

                            </tr>

                        ))

                    }

                </tbody>

            </table>

        </div>

    );

}

export default AdminDashboard;