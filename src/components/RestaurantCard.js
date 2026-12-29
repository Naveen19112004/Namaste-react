import { CDN_URL } from '../utils/constants';
import { Link } from 'react-router-dom';

const RestaurantCard = (props) => {
    // Props are values passed down from Body for this one restaurant card.
    const { resData } = props;

    const {
        cloudinaryImageId,
        name,
        avgRating,
        cuisines,
        costForTwo,
        sla,
    } = resData?.data ?? {};

    // This API restaurant id is put in the URL when the card is clicked.
    // App.js matches that URL to /restaurant/:resId, then RestaurantMenu reads resId.
    // Link changes the page inside React without reloading the whole browser page.
    // The API gives an image id; CDN_URL is the common start of its image URL.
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

