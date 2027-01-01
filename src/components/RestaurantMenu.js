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
        <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
            <section className="rounded-3xl bg-gradient-to-br from-orange-600 to-amber-500 p-6 text-white shadow-lg sm:p-8">
                <p className="text-sm font-bold uppercase tracking-[0.18em] text-orange-100">Restaurant menu</p>
                <h1 className="mt-2 text-3xl font-extrabold sm:text-4xl">{name}</h1>
                <p className="mt-3 text-sm text-orange-50 sm:text-base">
                    {cuisines?.join(', ')} <span className="mx-2">·</span> {costForTwoMessage}
                </p>
            </section>
            <section className="mt-8">
                <div className="mb-4 flex items-end justify-between border-b border-slate-200 pb-3">
                    <h2 className="text-2xl font-extrabold text-slate-900">Menu</h2>
                    <span className="text-sm text-slate-500">{itemCards.length} items</span>
                </div>
                <ul className="divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                {itemCards?.map((item) => (
                    <li className="p-4 sm:p-5" key={item?.card?.info?.id}>
                        <div className="flex items-start justify-between gap-4">
                            <div>
                                <h3 className="font-bold text-slate-900">{item?.card?.info?.name}</h3>
                                {item?.card?.info?.description && <p className="mt-1 max-w-xl text-sm leading-relaxed text-slate-500">{item.card.info.description}</p>}
                            </div>
                            <span className="shrink-0 rounded-lg bg-orange-50 px-3 py-1.5 text-sm font-bold text-orange-700">
                                Rs. {(item?.card?.info?.price ?? item?.card?.info?.defaultPrice ?? 0) / 100}
                            </span>
                        </div>
                        {item?.card?.info?.addons?.flatMap((addonGroup) => addonGroup.choices ?? []).length > 0 && (
                            <ul className="mt-3 flex flex-wrap gap-2">
                                {item.card.info.addons
                                    .flatMap((addonGroup) => addonGroup.choices ?? [])
                                    .map((extra) => (
                                        <li className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600" key={extra.id}>
                                            Extra: {extra.name} · Rs. {extra.price / 100}
                                        </li>
                                    ))}
                            </ul>
                        )}
                    </li>
                ))}
                </ul>
            </section>
        </main>
    );
};

export default RestaurantMenu;
