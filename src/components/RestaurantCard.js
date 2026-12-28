import { CDN_URL } from '../utils/constants';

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
    );
};

export default RestaurantCard;

//how to take the or fetch the data from the real api like swiggy 
//got ot the inspect->network tab->fetch/xhr (gives the api calls which fetches the data only)
//find out from them, what is actually sent and what are we receiving
//got to headers for the url
//go to the preview for the data
//So we have so much data now,So we dont use all of that in this , So study the api and find out 
//what data you actually want to use in this or for this particular project
//now follow the path where that data has actually  setFilteredRestaurant(json?.data?.cards[4]?.card?.card?.gridElements?.infoWithStyle?.restaurants);
//like this  and do optional chaining ,actually try to to map that in the preview ab=nd do this chaining 
//So actually any api can change ,not only for swiggy for any apps or websites, it is quite noraml,So just keep updationg ,if something happens
