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


//Sass ,scss ,material ui ,Bootstrap ,chakra ui all these are various ways to use the css
//trending latest css that is , tailwind css 
//we will use that 
 //iyt works with all other frameworks '
 //we have to install it in different way 
 //choose pracel 
 //chosse the guide according ly   
 // npm install -D tailwindcss postcss
 //what is postcss
 //tool fro transforming css wwith js 
 //to transform css inside the jss
 //it created the tailwind.config.js
 //we will create config file for the post css also 
 //whuch is mentioned in the documentation
 //which is .postcssrc, it is teh configuration for the postcss
 //
// {
//     "plugins":{
//         "tailwincss":{}
//     }
// }
//mentioned in the documentation
//you have to tell the css that we have to usethe tailwindcss here
//So , it the way that postcss undersatnds ,what is written inside the tailwind 
//which actually means , we are using the tailwind in our project , please undersatnd the way , what is written inside the tailwind
//rule 2
//we need to write somehthing inside the cotent 
//content:["./src/**/*.{html,js,ts,jsx,tsx"],what is this doing 
//this content ->takes the list ->list of all files , where i can use all the tailwindcss , any files which are inside src folder , under these extensions ,to actually track and understand 
//import tailwind into the index.css
//@tailwindcss base;
// @tailwindcss components;
// @tailwindcss utilities;
//we remove the comoplete css 
//we will not touch the css ever again
//now our project is like ready to use the tailwind in our project now 


//we will use the taiwkind for the , because in production , people will creat some many classses for the css , but tailwing we can use the compoente taht we want 