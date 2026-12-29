import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Shimmer from './Shimmer';

const RestaurantMenu = () => {
    // null means the menu has not arrived yet; the Shimmer is shown in that case.
    const [resInfo, setResInfo] = useState(null);
    // Read the id that RestaurantCard put in the URL, for example /restaurant/123.
    const { resId } = useParams();

    // Fetch this restaurant's menu on page entry and if the URL id changes.
    // resId is added to the API URL below so the server knows which menu to return.
    useEffect(() => {
        fetchMenu();
    }, [resId]);

    // Wait for the networ k response, then convert its body from JSON into JavaScript data.
    const fetchMenu = async () => {
        const data = await fetch(
            `https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=12.894791004339474&lng=77.71848210293973&restaurantId=${resId}&catalog_qa=undefined&submitAction=ENTER`
        );
        const json = await data.json();
        // Swiggy usually puts the useful response under data; ?? keeps the whole
        // response as a fallback when that field is absent.
        setResInfo(json?.data ?? json);
    };

    if (resInfo === null) return <Shimmer />;

    // These paths follow the shape of the menu response. Optional chaining keeps
    // a missing response field from crashing the component.
    const { name, cuisines, costForTwoMessage } =
        resInfo?.cards?.[2]?.card?.card?.info ?? {};
    const { itemCards } =
        resInfo?.cards?.[3]?.groupedCard?.cardGroupMap?.REGULAR?.cards?.[1]?.card?.card ?? {};

    return (
        <div className="menu">
            <h1>{name}</h1>
            <p>
                {cuisines?.join(', ')} - {costForTwoMessage}
            </p>
            <h2>Menu</h2>
            <ul>
                {/* Each menu item needs a stable id as its key when rendered from a list. */}
                {itemCards?.map((item) => (
                    <li key={item?.card?.info?.id}>
                        {item?.card?.info?.name} - Rs.{' '}
                        {/* Swiggy prices are paise, so divide by 100 to display rupees. */}
                        {(item?.card?.info?.price ?? item?.card?.info?.defaultPrice) / 100}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default RestaurantMenu;
