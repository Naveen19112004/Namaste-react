const RestaurantCard = ({ restaurant }) => {
    return (
        <div className="res-card">
            <h3>{restaurant.name}</h3>
            <img className="res-logo" src={restaurant.image} alt={restaurant.name} />
            <p>{restaurant.cuisine}</p>
            <p>price:{restaurant.price}</p>
            <p>rating:{restaurant.rating}</p>
        </div>
    );
};

export default RestaurantCard;
