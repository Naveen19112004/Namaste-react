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

// Parcel is the bundler. It follows our imports and prepares JavaScript files
// for the browser. Without code splitting, the code for all these pages can be
// included in the initial bundle, even when a user has not visited every page.
// A very large initial bundle takes longer to download and parse.
//
// We could avoid bundling, but then the browser would need to request many
// separate files. Code splitting gives us a middle ground: split the app into
// smaller bundles (also called chunks) and load a chunk when it is needed.
// This is also called on-demand loading or lazy loading.
//
// lazy() takes a function that returns a dynamic import. The import() function
// asks Parcel to make a separate chunk for Grocery. React requests that chunk
// the first time the Grocery component is rendered, such as when the user
// navigates to /grocery. The imported file must have a default export.
//
// To see the separate request, open the browser DevTools Network tab, choose
// the JS filter, and click the Grocery link. The Grocery chunk should appear
// as a request then, instead of being needed for the initial page load.
const Grocery=lazy(()=>import("./components/Grocery.js"));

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
             {
                path:"/grocery",
                // A lazy component suspends while its chunk is downloading.
                // Suspense shows this fallback until Grocery is ready to render.
                element:(
                    <Suspense fallback={<h1>Loading....</h1>}>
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


