import RestaurantCard from './RestaurantCard';
import { useState, useEffect } from 'react';
import Shimmer from './Shimmer';
import useOnlineStatus from '../utils/useOnlineStatus';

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
            'https://proxy.corsfix.com/?https://www.swiggy.com/dapi/restaurants/list/v5?lat=12.894791004339474&lng=77.71848210293973&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING'
        );
        const json = await data.json();
        console.log(json);

        const restaurantCard = json?.data?.cards?.find(
            (card) => card?.card?.card?.gridElements?.infoWithStyle?.restaurants
        );
        const restaurants =
            restaurantCard?.card?.card?.gridElements?.infoWithStyle?.restaurants ?? [];

        console.log(restaurants);
        setListOfRestaurant(restaurants);
        setFilteredRestaurant(restaurants);
    };
    const onlineStatus=useOnlineStatus();
    if(onlineStatus===false){
        return (
            <div>Something went wrong , there is a issue with the internet </div>
        ) 
    }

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

//creating another hook -for the online or offline sttus 
//if online show the restaurants and if offline show , internet not connected 
