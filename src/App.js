import React from 'react';
import ReactDOM from 'react-dom/client';
import Header from './components/Header.js';
import Body from './components/Body.js';
import About from "./components/About.js";
import Contact from "./components/Contact.js";
import Error from "./components/Error.js"
import { createBrowserRouter, RouterProvider, Outlet } from 'react-router-dom';
import RestaurantMenu from './components/RestaurantMenu.js';
import { lazy ,Suspense} from 'react';

const Grocery=lazy(()=>import("./components/Grocery.js"));

const AppLayout = () => {
    return (
        <div className="app min-h-screen bg-slate-50 text-slate-900">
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
             {
                path:"/grocery",
                element:(
                    <Suspense fallback={<h1 className="mx-auto max-w-7xl px-4 py-12 text-center text-xl font-semibold text-orange-700">Loading grocery...</h1>}>
                         <Grocery/>
                    </Suspense>),
            },
            {
                path:"/restaurant/:resId",
                element:<RestaurantMenu/>,
            },
        ],
        errorElement:<Error/>,  
    },
])
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<RouterProvider router={appRouter} />);

//HOComponent->takes teh compoonent and returns the component ->(just a noraml js object)
//when do we use it 
//takes component as a inout and adds a extra fetctures to the component and then returns it back 
//enhances a component
//we will learn it thoriugh tthe project 
//we are going to add promotion card on the some of the restauraNt cards 
//HOC->takes u the component and return the new component 