import RestaurantCard from './RestaurantCard';
import restaurantList from '../utils/mockData';
import {useState} from "react";

const Body = () => {
    let ListOfRestaurants=[
         { id: 'res-01', name: 'Meghana Foods', cuisine: 'Biryani, Andhra', rating: 4.3, price: 30, image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=640&q=80' },
         { id: 'res-02', name: 'Green Leaf Kitchen', cuisine: 'South Indian, Vegetarian', rating: 3.9, price: 22, image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=640&q=80' },
    ]
    return (
        <div className="body">
            <div className="filter">
                <button className="filter-btn" onClick={()=>{
                    //filter logic(for the best rated restaurants)
                    ListOfRestaurants=ListOfRestaurants.filter((resturant)=>(
                        resturant.rating > 4
                    ));
                    console.log(ListOfRestaurants);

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


//filter method 
//we updated it by filter method , which we can see on the console ,but not on the ui , 
//but the ui is not getting updated
//this is the thing(updating the Dom efficiently) that react is trying to solve
//not only react ,others as well , view vite ,angular
//So react has the superpower .,which is the super power variable which are hooks 
//A hook is normal js function , bu tht fn has lot of powers in react 
//here we are updating ,the listofrestaurants but ui not gettin updated 