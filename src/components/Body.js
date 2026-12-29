import RestaurantCard from './RestaurantCard';
import { useState, useEffect } from 'react';
import Shimmer from './Shimmer';

const Body = () => {
    // State stores values used by the UI. Calling a setter updates the value
    // and asks React to render this component again.
    const [ListOfRestaurant, setListOfRestaurant] = useState([]);
    // Keep the original list so search and rating filters can start from all restaurants.
    const [FilteredRestaurant, setFilteredRestaurant] = useState([]);
    // This state is connected to the input, so the text shown there stays in sync.
    const [searchText, setsearchText] = useState('');

    console.log('Body Rendered');

    // An empty dependency array means fetch the restaurant data after the first render.
    useEffect(() => {
        fetchData();
    }, []);

    // async/await lets us wait for the server response and then read its JSON data.
    const fetchData = async () => {
        const data = await fetch(
            'https://proxy.corsfix.com/?https://www.swiggy.com/dapi/restaurants/list/v5?lat=12.894791004339474&lng=77.71848210293973&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING'
        );
        const json = await data.json();
        console.log(json);

        // Optional chaining (?.) safely checks nested API fields that might be missing.
        const restaurantCard = json?.data?.cards?.find(
            (card) => card?.card?.card?.gridElements?.infoWithStyle?.restaurants
        );
        const restaurants =
            restaurantCard?.card?.card?.gridElements?.infoWithStyle?.restaurants ?? [];

        console.log(restaurants);
        // Save the full list and the list currently shown on screen.
        setListOfRestaurant(restaurants);
        setFilteredRestaurant(restaurants);
    };

    // Show placeholder cards until the API has provided restaurant data.
    return ListOfRestaurant.length === 0 ? (
        <Shimmer />
    ) : (
        <div className="body">
            <div className="filter">
                <div className="Search">
                    {/* A controlled input gets its value from state and updates it on typing. */}
                    <input
                        type="text"
                        className="search-box"
                        value={searchText}
                        onChange={(event) => setsearchText(event.target.value)}
                        placeholder="Search restaurants"
                    />
                    <button
                        onClick={() => {
                            // filter() makes a new array containing matching restaurant names.
                            const filteredRestaurant = ListOfRestaurant.filter((res) =>
                                res.info.name.toLowerCase().includes(searchText.toLowerCase())
                            );
                            setFilteredRestaurant(filteredRestaurant);
                        }}
                    >
                        Search
                    </button>
                </div>

                <button
                    className="filter-btn"
                    onClick={() => {
                        // Use the full list each time, so this filter can be reset by searching.
                        const topRatedRestaurants = ListOfRestaurant.filter(
                            (restaurant) => Number(restaurant.info.avgRating) > 4.3
                        );
                        setFilteredRestaurant(topRatedRestaurants);
                    }}
                >
                    Top-rated restaurants
                </button>
            </div>

            <div className="res-container">
                {/* map() makes a card for each restaurant from the API list.
                    The id is also passed inside resData so RestaurantCard can build
                    a link to that restaurant's menu page. */}
                {FilteredRestaurant.map((restaurant) => (
                    <Link to={/restaurant/+restaurant.info.id}><RestaurantCard
                        key={restaurant.info.id}
                        resData={{ data: restaurant.info }}
                    /></Link>
                ))}
            </div>
        </div>
    );
};

export default Body;

