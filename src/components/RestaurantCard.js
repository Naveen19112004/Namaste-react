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
        <Link to={`/restaurant/${resData?.data?.id}`}>
            <div className="res-card" style={{ backgroundColor: '#f0f0f0' }}>
                <img
                    className="res-logo"
                    src={CDN_URL + cloudinaryImageId}
                    alt={name}
                />
                <h3>{name}</h3>
                <h4>{cuisines?.join(', ')}</h4>
                <h4>{avgRating} stars</h4>
                <h4>{costForTwo}</h4>
                <h4>{sla?.deliveryTime} minutes</h4>
            </div>
        </Link>
    );
};

export default RestaurantCard;

