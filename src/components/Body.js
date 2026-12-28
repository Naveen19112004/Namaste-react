import RestaurantCard from './RestaurantCard';
import { useState, useEffect } from 'react';
import Shimmer from './Shimmer';

const Body = () => {
    const [ListOfRestaurant, setListOfRestaurant] = useState([]);
    const [FilteredRestaurant, setFilteredRestaurant] = useState([]);
    const [searchText, setsearchText] = useState('');

    console.log('Body Rendered');

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        const data = await fetch(
            //to fix the cors by ourselves without the extension,
            //what it does,goes to the corsfix website ,it internally calls the swiggy ,then it comes to us from corsfix 
            'https://proxy.corsfix.com/?https://www.swiggy.com/dapi/restaurants/list/v5?lat=12.894791004339474&lng=77.71848210293973&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING'
        );
        const json = await data.json();
        console.log(json);

        // Find the card that contains the restaurant list in the API response.
        const restaurantCard = json?.data?.cards?.find(
            (card) => card?.card?.card?.gridElements?.infoWithStyle?.restaurants
        );
        const restaurants =
            restaurantCard?.card?.card?.gridElements?.infoWithStyle?.restaurants ?? [];

        console.log(restaurants);
        setListOfRestaurant(restaurants);
        setFilteredRestaurant(restaurants);
    };

    // While the API data is loading, show the shimmer cards.
    return ListOfRestaurant.length === 0 ? (
        <Shimmer />
    ) : (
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
                {FilteredRestaurant.map((restaurant) => (
                    <RestaurantCard
                        key={restaurant.info.id}
                        resData={{ data: restaurant.info }}
                    />
                ))}
            </div>
        </div>
    );
};

export default Body;

//how to take the or fetch the data from the real api like swiggy
//got ot the inspect->network tab->fetch/xhr (gives the api calls which fetches the data only)
//find out from them, what is actually sent and what are we receiving
//got to headers for the url
//go to the preview for the data
//So we have so much data now,So we dont use all of that in this , So study the api and find out
//what data you actually want to use in this or for this particular project
//now follow the path where that data has actually setFilteredRestaurant(json?.data?.cards[4]?.card?.card?.gridElements?.infoWithStyle?.restaurants);
//like this and do optional chaining, actually try to map that in the preview and do this chaining
//So actually any api can change, not only for Swiggy for any apps or websites, it is quite normal, so just keep updating if something happens
