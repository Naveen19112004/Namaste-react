import { useParams } from 'react-router-dom';
import Shimmer from './Shimmer';
import useRestaurantMenu from '../utils/useRestaurantMenu';
const RestaurantMenu = () => {
    const { resId } = useParams();
    const resInfo=useRestaurantMenu(resId);

    if (resInfo === null) return <Shimmer />;

    const { name, cuisines, costForTwoMessage } =resInfo?.cards?.[2]?.card?.card?.info ?? {};

    const menuGroups =resInfo?.cards?.[3]?.groupedCard?.cardGroupMap?.REGULAR?.cards ?? [];

    const itemCards = menuGroups.flatMap(
        (group) => group?.card?.card?.itemCards ?? []
    );

    return (
        <div className="menu">
            <h1>{name}</h1>
            <p>
                {cuisines?.join(', ')} - {costForTwoMessage}
            </p>
            <h2>Menu</h2>
            <ul>
                {itemCards?.map((item) => (
                    <li key={item?.card?.info?.id}>
                        {item?.card?.info?.name} - Rs.{' '}
                        {(item?.card?.info?.price ?? item?.card?.info?.defaultPrice ?? 0) / 100}
                        {item?.card?.info?.addons?.flatMap((addonGroup) => addonGroup.choices ?? []).length > 0 && (
                            <ul>
                                {item.card.info.addons
                                    .flatMap((addonGroup) => addonGroup.choices ?? [])
                                    .map((extra) => (
                                        <li key={extra.id}>
                                            Extra: {extra.name} - Rs. {extra.price / 100}
                                        </li>
                                    ))}
                            </ul>
                        )}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default RestaurantMenu;
//Custom Hooks 
//Single responsibility Princile
//which means for example, Body component renders only body ,not anything else , this i s alled single responsibility 
//your functional component -must have single responsibility //likt to display restaurant menu 

//Maintain the code in modualr fashion
//moduarity=break down the code ,different samll samll modules, so that our code becomes , so much maintainable ,more testable  ,and because of the componets->more resuable 
//keep the componenet as light as possible 
//this ia lso called the abstraction
//we took that data out and made separate logic 
//there is no change in the data ,but this is the way of building the good code .
