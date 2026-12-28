import React from 'react';
import ReactDOM from 'react-dom/client';
import Header from './components/Header.js';
import Body from './components/Body.js';
import About from "./components/About.js";
import Contact from "./components/Contact.js";
import Error from "./components/Error.js"
import { createBrowserRouter, RouterProvider, Outlet } from 'react-router-dom';

const AppLayout = () => {
    return (
        <div className="app">
            <Header />
            <Outlet />
        </div>
    );
};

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
        ],
        errorElement:<Error/>,  
    },
])
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<RouterProvider router={appRouter} />);

//Now we want o add the url link to the about us and all,but not using the anchor tag in react 
//why?
//because the whole page the got refreshed
//you can navigate to diff page , without reloading the page 
//insetad of href , we can use the is,ie.e,  Link component
//how to use this 
//it works the same as anchor tag like href
//only diff is ,that is ,Link and to(what page we want to redirect to 
//it will not reload the page ,So it willl be very fast ->super powerful 
//So only page ->just changing the components -> this is why it is called single page application

//there are 2 types of routing 
//1.client side routing 
//2,. server side routing 

//whenever we have multiple page , we need routing , So very important 