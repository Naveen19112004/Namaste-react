const RestaurantCard = ({ restaurant }) => {
    return (
        <div className="res-card">
            <h3>{restaurant.name}</h3>
            <img
                className="res-logo"
                src={`https://media-assets.swiggy.com/swiggy/image/upload/${restaurant.cloudinaryImageId}`}
                alt={restaurant.name}
            />
            <p>{restaurant.cuisines}</p>
            <p>price: {restaurant.costForTwo}</p>
            <p>rating: {restaurant.avgRating}</p>
        </div>
    );
};

export default RestaurantCard;
