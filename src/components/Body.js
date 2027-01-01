import RestaurantCard, { withPromotedLabel } from './RestaurantCard';
import { useState, useEffect } from 'react';
import Shimmer from './Shimmer';
import useOnlineStatus from '../utils/useOnlineStatus';

const PromotedRestaurantCard = withPromotedLabel(RestaurantCard);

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
            <div className="mx-auto mt-16 max-w-xl rounded-2xl border border-rose-200 bg-rose-50 p-8 text-center text-rose-800 shadow-sm">
                <h1 className="text-xl font-bold">You appear to be offline</h1>
                <p className="mt-2 text-sm">Check your internet connection and try again.</p>
            </div>
        ) 
    }

    return ListOfRestaurant.length === 0 ? (
        <Shimmer />
    ) : (
        <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:py-10"> 
            <div className="mb-7 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                <div>
                    <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-600">Good food, nearby</p>
                    <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">Discover restaurants</h1>
                    <p className="mt-2 text-slate-500">Find something delicious for your next meal.</p>
                </div>
                <div className="flex flex-col gap-3 sm:min-w-[420px] sm:flex-row">
                    <input
                        type="text"
                        className="min-w-0 flex-1 rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-orange-500 focus:ring-4 focus:ring-orange-100"
                        value={searchText}
                        onChange={(event) => setsearchText(event.target.value)}
                        placeholder="Search restaurants"
                    />
                    <button
                        className="rounded-xl bg-orange-600 px-5 py-3 font-semibold text-white shadow-sm transition hover:bg-orange-700 focus:outline-none focus:ring-4 focus:ring-orange-200"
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
            </div>
            <div className="mb-6 flex items-center justify-between border-b border-slate-200 pb-4">
                <p className="text-sm font-medium text-slate-500">{FilteredRestaurant.length} places to explore</p>
                <button
                    className="rounded-full border border-orange-200 bg-orange-50 px-4 py-2 text-sm font-semibold text-orange-700 transition hover:border-orange-400 hover:bg-orange-100 focus:outline-none focus:ring-4 focus:ring-orange-100"
                    onClick={() => {
                        const topRatedRestaurants = ListOfRestaurant.filter(
                            (restaurant) => Number(restaurant.info.avgRating) > 4.3
                        );
                        setFilteredRestaurant(topRatedRestaurants);
                    }}
                >
                    Top rated
                </button>
            </div>
            {FilteredRestaurant.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center text-slate-500">
                    No restaurants found. Try another search.
                </div>
            ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {FilteredRestaurant.map((restaurant) => {
                    const cardProps = { data: restaurant.info };
                    const isPromoted = restaurant.info?.promoted ?? restaurant.promoted;

                    return isPromoted ? (
                        <PromotedRestaurantCard
                            key={restaurant.info.id}
                            resData={cardProps}
                        />
                    ) : (
                        <RestaurantCard
                            key={restaurant.info.id}
                            resData={cardProps}
                        />
                    );
                })}
            </div>
            )}
        </main>
    );
};

export default Body;

