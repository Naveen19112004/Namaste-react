import RestaurantCard from './RestaurantCard';
import { useState, useEffect } from 'react';
import Shimmer from './Shimmer';

const Body = () => {
    const [ListOfRestaurants, setListOfRestaurants] = useState([]);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        const data = await fetch(
            'https://www.swiggy.com/dapi/restaurants/list/v5?lat=12.9716&lng=77.5946&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING'
        );
        const json = await data.json();
        console.log(json);

        const restaurantCard = json?.data?.cards?.find(
            (card) => card?.card?.card?.gridElements?.infoWithStyle?.restaurants
        );
        setListOfRestaurants(
            restaurantCard?.card?.card?.gridElements?.infoWithStyle?.restaurants ?? []
        );
    };

    //if taking time , that gap filled with this
    return ListOfRestaurants.length === 0 ? (
        <Shimmer />
    ) : (
        <div className="body">
            <div className="filter">
                <button
                    className="filter-btn"
                    onClick={() => {
                        const filteredList = ListOfRestaurants.filter(
                            (restaurant) => Number(restaurant.info.avgRating) > 4.3
                        );
                        setListOfRestaurants(filteredList);
                    }}
                >
                    Top-rated restaurants
                </button>
            </div>

            <div className="res-container">
                {ListOfRestaurants.map((restaurant) => (
                    <RestaurantCard
                        key={restaurant.info.id}
                        restaurant={restaurant.info}
                    />
                ))}
            </div>
        </div>
    );
};

export default Body;


