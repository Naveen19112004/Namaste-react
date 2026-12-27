import RestaurantCard from './RestaurantCard';
import { useState } from 'react';
import restaurantList from '../utils/mockData';

const Body = () => {
    // restaurantList keeps the full data; filteredList is what we show in the UI.
    const [filteredList, setfilteredList] = useState(restaurantList);
    const [searchText, setsearchText] = useState('');

    return (
        <div className="body">
            <div className="filter">
                <div className="Search">
                    <input
                        type="text"
                        className="search-box"
                        value={searchText}
                        onChange={(event) => setsearchText(event.target.value)}
                        placeholder="Search restaurants"
                    />
                    <button
                        onClick={() => {
                            // Search the full list so another search can show hidden restaurants again.
                            const filteredRestaurant = restaurantList.filter((res) =>
                                res.name.toLowerCase().includes(searchText.toLowerCase())
                            );
                            setfilteredList(filteredRestaurant);
                        }}
                    >
                        Search
                    </button>
                </div>
                <button
                    className="filter-btn"
                    onClick={() => {
                        const topRatedRestaurants = restaurantList.filter(
                            (restaurant) => restaurant.rating > 4.3
                        );
                        setfilteredList(topRatedRestaurants);
                    }}
                >
                    Top-rated restaurants
                </button>
            </div>

            <div className="res-container">
                {filteredList.map((restaurant) => (
                    <RestaurantCard
                        key={restaurant.id}
                        restaurant={restaurant}
                    />
                ))}
            </div>
        </div>
    );
};

export default Body;


