import { CDN_URL } from '../utils/constants';
import { Link } from 'react-router-dom';

const RestaurantCard = (props) => {
    const { resData } = props;

    const {
        cloudinaryImageId,
        name,
        avgRating,
        cuisines,
        costForTwo,
        sla,
    } = resData?.data ?? {};

    return (
        <Link className="group block overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:border-orange-200 hover:shadow-lg" to={`/restaurant/${resData?.data?.id}`}>
            <div>
                <img
                    className="h-48 w-full object-cover transition duration-300 group-hover:scale-105"
                    src={CDN_URL + cloudinaryImageId}
                    alt={name}
                />
                <div className="p-4">
                    <div className="flex items-start justify-between gap-3">
                        <h2 className="line-clamp-2 text-lg font-bold leading-snug text-slate-900">{name}</h2>
                        <span className="shrink-0 rounded-lg bg-emerald-50 px-2 py-1 text-xs font-bold text-emerald-700">★ {avgRating}</span>
                    </div>
                    <p className="mt-2 line-clamp-2 min-h-10 text-sm text-slate-500">{cuisines?.join(', ')}</p>
                    <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs font-medium text-slate-600">
                        <span>{costForTwo}</span>
                        <span>{sla?.deliveryTime} min</span>
                    </div>
                </div>
            </div>
        </Link>
    );
};

export default RestaurantCard;


//HOC
//input -restaurant card ==>restaurantCard PRomoted
//hOF are pure fns ,it will not modify the original fn


export const withPromotedLabel=(RestaurantCard)=>{
    return (props)=>{
        return (
            <div className="relative">
                <span className="absolute left-3 top-3 z-[1] rounded-full bg-slate-900/85 px-3 py-1 text-xs font-bold uppercase tracking-wide text-white shadow">
                    Promoted
                </span>
                <RestaurantCard {...props}/>
            </div>
        )
    }
}
