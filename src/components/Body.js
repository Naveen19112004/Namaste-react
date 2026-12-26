import RestaurantCard from './RestaurantCard';
import restaurantList from '../utils/mockData';
import {useState,useEffect} from "react";

const Body = () => {
    const [ListOfRestaurants, setListOfRestaurants]= useState(restaurantList);
    useEffect(()=>{
        fetchData();
    },[]);
    //fetch will return a promise
    //So tohandle the promise , we can use the .then , resolve , catch,but also we can sue the latest approach async await , mcuh satndat
    const fetchData=async()=>{
        const data=await fetch("swiigy api");
        //So we get the eroor by the cors policy 
        //check below to bypass it
        const json=data.json();
        console.log(json);
        setListOfRestaurants(json.Data.cards[2]);
    }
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
//hook 
//it is nothing , it is normal js fn 

//Monolith 
//we will have everything in one project like apis,ui,db, sms,
//microservices
//different services for the different work., all these services combined to form one big service 
//there are different connections in these services, i.e they talk to each other 

//microservices can use different diff tech stack for every microservice like one service can be react , one can be view , 

//this video is 
//how react is going to commminucate with the other services this is the thing we are going to learnn in this lesseon

//Approach 1  .as soon as the page loads , we make the api call and then we render to the ui 
//Approach 2 .as soon as the page loads, we will render it , now we will make an api call ->we will quickly populate our new data ->and rerender again

//In react we will always use 2nd appraoch in react 
//this is the better appraoch and this is the better ux
//how?
//because in first approach we actually wait for the api response for 5000ms and then we suddenly see the response ,which is poor ux experience 
//in 2nd appraoch when we render first , we can atleast see the skeleton first an dslowly the website loads , the jitternesss is leess in this appraoch 
//we are redering twice ,that does not matter,because react has the one of the best rendering mechanism ,So 2 rendering is doesnot even matter

//useEffect
//it is  fn , so call it , like , useEffect(), then we have 2 arguments ,useEffet(1,2)
//1->callback fn ->and this callback fn is called , after your component remders, if we want to do somthing ,,after rendering the component the we must use this 
//2->dependency array

//useEffect is useful to implement the second appraoch 


//Cors policy ->calling swiggy.com form the local host blocked by the cors policy 
//our browser is not allowing us to call the swigyy api form the localhost (i.e. one origin to the another origin)
//if there is a origin mismatch , browser blocks that api call that is a cors policy 

//we can bypass this cors 
//what we can do ?
//install cors extension that allow us to bypass the cors (install it in the chrome )
