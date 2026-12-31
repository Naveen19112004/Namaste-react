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

//Custom Hooks 
//Single responsibility Princile
//which means for example, Body component renders only body ,not anything else , this i s alled single responsibility 
//your functional component -must have single responsibility //likt to display restaurant menu 

//Maintain the code in modualr fashion
//moduarity=break down the code ,different samll samll modules, so that our code becomes , so much maintainable ,more testable  ,and because of the componets->more resuable 
//keep the componenet as light as possible 
//So inthis restaurantCard ,there is some other functaionalityy feching the data 
//So we create the seaparate utility helper , So that resatuarant Card is not responsible of what that fetching is , and all ,it simple gives the data,and it is not responsible of that fetchu=ng ,and i is responsible for diaplaying only ->so it becomes more readable manitaianable,

//to create that hook
//we genearrlly do it in the utils 
//First ,understand the contract 
//what it takes 
//what it returns
//tehen write the middle logic 
//fetchdata
//export that hook as well 