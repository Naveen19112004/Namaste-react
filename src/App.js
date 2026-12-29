import React from 'react';
import ReactDOM from 'react-dom/client';
import Header from './components/Header.js';
import Body from './components/Body.js';
import About from "./components/About.js";
import Contact from "./components/Contact.js";
import Error from "./components/Error.js"
import { createBrowserRouter, RouterProvider, Outlet } from 'react-router-dom';
import RestaurantMenu from './components/RestaurantMenu.js';

const AppLayout = () => {
    return (
        <div className="app">
            <Header />
            {/* Outlet shows whichever child page matches the current URL. */}
            <Outlet />
        </div>
    );
};

// The router connects each URL path to the React component for that page.
// When a restaurant card links to /restaurant/123, the :resId route below
// matches it and React Router gives RestaurantMenu the value "123".
const appRouter=createBrowserRouter([
    {
        path:"/",
        element:<AppLayout/>,
        children:
        [
            {
                path:"/",
                element:<Body/>,

            },
            {
                path:"/about",
                element:<About/>,
            },
            {
                path:"/contact",
                element:<Contact/>,
            },
            {
                // :resId is a URL parameter: its value comes from the clicked restaurant card.
                // RestaurantMenu reads that value with useParams() and uses it in the menu API URL.
                path:"/restaurant/:resId",
                element:<RestaurantMenu/>,
            },
        ],
        errorElement:<Error/>,  
    },
])
const root = ReactDOM.createRoot(document.getElementById('root'));
// RouterProvider starts the routing system so Links and URL paths use appRouter.
root.render(<RouterProvider router={appRouter} />);

//whenever we have multiple page , we need routing , So very important 

//:resId this is the dynamic id ,which means this is automatically chanegd for every other id 
//will be diff for diff  restuarants 
