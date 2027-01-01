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
