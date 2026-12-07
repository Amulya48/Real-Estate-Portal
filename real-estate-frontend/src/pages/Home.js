import { useEffect, useState } from "react";
import { getProperties } from "../services/ApiService";
import PropertyCard from "../components/PropertyCard";
import Filter from "../components/Filter";

function Home() {

    const [properties, setProperties] = useState([]);
    const [filteredProperties, setFilteredProperties] = useState([]);

    useEffect(() => {
        loadProperties();
    }, []);

    const loadProperties = async () => {
        try {

            const response = await getProperties();

            console.log("Properties:", response.data);

            setProperties(response.data);
            setFilteredProperties(response.data);

        } catch (error) {

            console.error(error);
            alert("Failed to load properties");

        }
    };

    const handleFilter = (filter) => {

        let result = [...properties];

        // Filter by City
        if (filter.city.trim() !== "") {
            result = result.filter((property) =>
                property.city &&
                property.city.toLowerCase().includes(filter.city.toLowerCase())
            );
        }

        // Filter by Property Type
        if (filter.type.trim() !== "") {
            result = result.filter((property) =>
                property.propertyType &&
                property.propertyType.toLowerCase() === filter.type.toLowerCase()
            );
        }

        // Filter by Price
        if (filter.price !== "") {
            result = result.filter((property) =>
                Number(property.price) <= Number(filter.price)
            );
        }

        setFilteredProperties(result);
    };

    return (
        <div className="container mt-4">

            <h2 className="text-center mb-4">
                Latest Properties
            </h2>

            <Filter onFilter={handleFilter} />

            <div className="row">

                {filteredProperties.length > 0 ? (

                    filteredProperties.map((property) => (

                        <div
                            className="col-md-4 mb-4"
                            key={property.id}
                        >
                            <PropertyCard property={property} />
                        </div>

                    ))

                ) : (

                    <div className="col-12 text-center mt-5">
                        <h3>No Properties Found</h3>
                    </div>

                )}

            </div>

        </div>
    );
}

export default Home;