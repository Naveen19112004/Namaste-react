import RestaurantCard from './RestaurantCard';
import restaurantList from '../utils/mockData';
import {useState} from "react";
//how to use useState
const Body = () => {
    const [ListOfRestaurants, setListOfRestaurants]= useState([
         { id: 'res-01', name: 'Meghana Foods', cuisine: 'Biryani, Andhra', rating: 4.3, price: 30, image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=640&q=80' },
         { id: 'res-02', name: 'Green Leaf Kitchen', cuisine: 'South Indian, Vegetarian', rating: 3.9, price: 22, image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=640&q=80' },
    ]);
    return (
        <div className="body">
            <div className="filter">
                <button className="filter-btn" onClick={()=>{
                    const filteredList=ListOfRestaurants.filter((resturant)=>(
                        resturant.rating > 4
                    ));
                    setListOfRestaurants(filteredList);
                }}
                    >Top-rated restaurants</button>
            </div>

            <div className="res-container">
                {ListOfRestaurants.map((restaurant) => (
                    <RestaurantCard
                        key={restaurant.id}
                        restaurant={restaurant}
                    />
                ))}
            </div>
        </div>
    );
};

export default Body;


//useState();
// useState([])->[] , which is deafult value is null;So inside value ais the deafult value ;
//So it will be updated automatically by second part of the setListOfres
//the superpower variabble puts the ui sync with data layer ,but in case of normal variable , it is not getting updating
//So whenever the sate variable updates , the state variable rerenders the component (react will rerender the component )

