import RestaurantCard from './RestaurantCard';
import restaurantList from '../utils/mockData';
import {useState} from "react";

const Body = () => {
    //by default we have sent the restaurantList
    const [ListOfRestaurants, setListOfRestaurants]= useState(restaurantList);
    return (
        <div className="body">
            <div className="filter">
                <button className="filter-btn" onClick={()=>{
                    const filteredList=ListOfRestaurants.filter((resturant)=>(
                        resturant.rating > 4.3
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

//react is good at the dom manipulation ,default it is having those all 15 cards , wand when on updation , react rerenders the component without reloading the page 
//const [ListOfRestaurants, setListOfRestaurants]= useState(restaurantList); to set the default we assign like this 


//how react is doing this actually?(when we changed that variable , react automatically refreshes that component)
 
//how?
//react uses something known as (recogsilation algorithm )this new algoritm came in react 16
//which is also known as (react fibre) 
//example:
//we ahve the dom (restaurant-container ) which has 7 restaurants cards
//Now my ui changes from 7 to 3 filtered cards
//what react does?
//So when intially have 7 cards , react creates the virtual dom of it 
//what is virtual dom?
//Virtual dom is representation of the actual dom
//e.g <div><div/> which is actually object (all the jsx in any componenet is the virtual dom=>which is object (actually that jsx returns the object right ))

//diff algoruthm 
//it finds out the difference between the updated virtual dom and the previous virtual dom and then actually updates the dom
//react finds out the diifference between the objects and then updates actual dom

//why react is fast ?
//beacuse it does efficient dom manupliation(how?) because it has  a virtual dom
//it finds out the diffrerence and updates the ui 
//[ListOfRestaurants, setListOfRestaurants] second one is written because , there has to be some trigger to update the or check the diffrernce and then update the dom
//so whenever second function triggers , it start using the diff algoritm (reconsilation) and updates the dom

// that is actually a array destructing
// const arr=useState();
//const [ListOfRestaurants, setListOfRestaurants]=arr;->actua;;a array destructing 
