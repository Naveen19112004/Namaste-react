import React, { useState } from 'react';
import ReactDOM from 'react-dom/client';

// Restaurant data: each object supplies the props shown by RestaurantCard.
const restaurantList = [
    { id: 'res-01', name: 'Meghana Foods', cuisine: 'Biryani, Andhra', rating: 4.3, price: 30, image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=640&q=80' },
    { id: 'res-02', name: 'Green Leaf Kitchen', cuisine: 'South Indian, Vegetarian', rating: 4.5, price: 22, image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=640&q=80' },
    { id: 'res-03', name: 'The Curry House', cuisine: 'North Indian, Curry', rating: 4.1, price: 28, image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=640&q=80' },
    { id: 'res-04', name: 'Wok This Way', cuisine: 'Chinese, Asian', rating: 4.2, price: 26, image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=640&q=80' },
    { id: 'res-05', name: 'Slice District', cuisine: 'Pizza, Italian', rating: 4.4, price: 25, image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=640&q=80' },
    { id: 'res-06', name: 'Burger Junction', cuisine: 'Burgers, American', rating: 4.0, price: 20, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=640&q=80' },
    { id: 'res-07', name: 'Dosa Corner', cuisine: 'South Indian, Dosa', rating: 4.6, price: 18, image: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=640&q=80' },
    { id: 'res-08', name: 'Sushi Garden', cuisine: 'Japanese, Sushi', rating: 4.5, price: 34, image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=640&q=80' },
    { id: 'res-09', name: 'Taco Town', cuisine: 'Mexican, Tacos', rating: 4.2, price: 23, image: 'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&w=640&q=80' },
    { id: 'res-10', name: 'Punjab Grill', cuisine: 'Punjabi, Tandoor', rating: 4.4, price: 32, image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=640&q=80' },
    { id: 'res-11', name: 'Noodle Story', cuisine: 'Thai, Noodles', rating: 4.1, price: 24, image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=640&q=80' },
    { id: 'res-12', name: 'Coastal Catch', cuisine: 'Seafood, Coastal', rating: 4.3, price: 36, image: 'https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=640&q=80' },
    { id: 'res-13', name: 'Falafel Stop', cuisine: 'Mediterranean, Wraps', rating: 4.2, price: 21, image: 'https://images.unsplash.com/photo-1593001874117-c99c800e3eb2?auto=format&fit=crop&w=640&q=80' },
    { id: 'res-14', name: 'Sweet Crumbs', cuisine: 'Bakery, Desserts', rating: 4.7, price: 16, image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=640&q=80' },
    { id: 'res-15', name: 'Garden Bowl', cuisine: 'Healthy, Salads', rating: 4.3, price: 19, image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=640&q=80' },
];

// Header
// -logo
// -Nav Items
const Header = () => {
    return (
        <div className="header">
            <div className="logo-container">
                <img className="logo" src="https://cdn-icons-png.flaticon.com/512/9417/9417083.png" alt="Food logo" />
            </div>
            <div className="nav-items">
                <ul>
                    <li>Home</li>
                    <li>About</li>
                    <li>Contact</li>
                    <li>Cart</li>
                </ul>
            </div>
        </div>
    );
};

const RestaurantCard = ({ restaurant }) => {
    return (
        <div className="res-card">
            <h3>{restaurant.name}</h3>
            <img className="res-logo" src={restaurant.image} alt={restaurant.name} />
            <p>{restaurant.cuisine}</p>
            <p>Price: £{restaurant.price} for two</p>
            <p>Rating: {restaurant.rating}</p>
        </div>
    );
};

// Body
// -Search Bar
// -RestaurantContainer
//  -Restaurant Card
const Body = () => {
    const [searchText, setSearchText] = useState('');
    const filteredRestaurants = restaurantList.filter((restaurant) =>
        `${restaurant.name} ${restaurant.cuisine}`.toLowerCase().includes(searchText.toLowerCase())
    );

    return (
        <div className="body">
            <div className="Search">
                <input
                    type="search"
                    placeholder="Search restaurants or cuisine"
                    value={searchText}
                    onChange={(event) => setSearchText(event.target.value)}
                />
            </div>
            <div className="res-container">
                {filteredRestaurants.map((restaurant) => (
                    <RestaurantCard key={restaurant.id} restaurant={restaurant} />
                ))}
                {filteredRestaurants.length === 0 && <p>No restaurants found.</p>}
            </div>
        </div>
    );
};

// Footer
// -Copyright
// -Links
// -Addresses
// -Contact
const AppLayout = () => {
    return (
        <div className="app">
            <Header />
            <Body />
        </div>
    );
};

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<AppLayout />);

// NOTES
// style={{}}: the outer braces tell JSX that JavaScript follows; the inner
// braces contain the JavaScript style object. Example: <div style={{ color: 'red' }} />
// This is inline CSS in JSX.

// Config-driven UI:
// The UI is controlled by data. For example, an app can show different orders
// or offers depending on the user's location. The backend can send that config,
// and the frontend uses it to decide what to display.

// React list keys:
// Give each mapped component a unique, stable key, such as restaurant.id.
// Keys help React match items between renders when a list changes. This lets
// React update the right items instead of confusing one restaurant for another.
// Avoid using the array index as a key when list items can be added, removed,
// or reordered, because an item's index can change.

// Frontend development includes handling data as well as building the UI.
// We receive data from an API and display it in components. Real applications
// may use production APIs; this example uses a local array of sample objects.

//props
//like sending the arguments to the js function 
//(props)=>
//we can use  it like props.data.image 
//or
//{}->destruct directly likw we did above 
// const data =props
//{name,imgsrc,price}=data;
