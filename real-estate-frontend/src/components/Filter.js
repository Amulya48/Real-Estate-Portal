import { useState } from "react";

function Filter({ onFilter }) {

    const [city, setCity] = useState("");
    const [type, setType] = useState("");
    const [price, setPrice] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        onFilter({
            city,
            type,
            price
        });
    };

    const handleReset = () => {

        setCity("");
        setType("");
        setPrice("");

        onFilter({
            city: "",
            type: "",
            price: ""
        });

    };

    return (

        <div className="filter-card">

            <h4 className="mb-4 text-center">
                Search Properties
            </h4>

            <form onSubmit={handleSubmit}>

                <div className="row">

                    <div className="col-md-4 mb-3">

                        <label className="form-label">
                            City
                        </label>

                        <input
                            type="text"
                            className="form-control"
                            placeholder="Enter City"
                            value={city}
                            onChange={(e) => setCity(e.target.value)}
                        />

                    </div>

                    <div className="col-md-4 mb-3">

                        <label className="form-label">
                            Property Type
                        </label>

                        <select
                            className="form-select"
                            value={type}
                            onChange={(e) => setType(e.target.value)}
                        >

                            <option value="">All Types</option>
                            <option value="Apartment">Apartment</option>
                            <option value="Villa">Villa</option>
                            <option value="House">House</option>
                            <option value="Plot">Plot</option>

                        </select>

                    </div>

                    <div className="col-md-4 mb-3">

                        <label className="form-label">
                            Maximum Price
                        </label>

                        <input
                            type="number"
                            className="form-control"
                            placeholder="Enter Maximum Price"
                            value={price}
                            onChange={(e) => setPrice(e.target.value)}
                        />

                    </div>

                </div>

                <div className="text-center mt-3">

                    <button
                        type="submit"
                        className="btn btn-primary me-3"
                    >
                        🔍 Search
                    </button>

                    <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={handleReset}
                    >
                        Reset
                    </button>

                </div>

            </form>

        </div>

    );

}

export default Filter;