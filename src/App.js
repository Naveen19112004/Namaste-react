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

//header should always be there 
//whatever page you go
//we use the outlet component 
// and pass thhem as children ,So outlet actually replace acc to the url that we write or fetch in the browser ,
