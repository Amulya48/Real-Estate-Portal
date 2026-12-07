import { useEffect, useState } from "react";
import axios from "axios";
import PropertyCard from "../components/PropertyCard";

function Favorites() {

    const [favoriteProperties, setFavoriteProperties] = useState([]);

    useEffect(() => {
        loadFavorites();
    }, []);

    const loadFavorites = async () => {

        const loggedUser = JSON.parse(localStorage.getItem("user"));

        if (!loggedUser) {
            alert("Please Login First");
            return;
        }

        try {

            // Get favorite records
            const favoriteResponse = await axios.get(
                `http://localhost:8081/api/favorites/${loggedUser.id}`
            );

            const favorites = favoriteResponse.data;

            const propertyList = [];

            // Get property details for each favorite
            for (let favorite of favorites) {

                const propertyResponse = await axios.get(
                    `http://localhost:8081/api/properties/${favorite.propertyId}`
                );

                propertyList.push(propertyResponse.data);
            }

            setFavoriteProperties(propertyList);

        } catch (error) {

            console.log(error);

            alert("Unable to Load Favorites");

        }

    };

    return (

        <div className="container mt-4">

            <h2 className="text-center mb-4">

                ❤️ My Favorite Properties

            </h2>

            <div className="row">

                {

                    favoriteProperties.length > 0 ?

                        favoriteProperties.map((property) => (

                            <div
                                className="col-md-4 mb-4"
                                key={property.id}
                            >

                                <PropertyCard property={property} />

                            </div>

                        ))

                        :

                        <div className="text-center">

                            <h4>No Favorite Properties Found</h4>

                        </div>

                }

            </div>

        </div>

    );

}

export default Favorites;