import React, { useState } from 'react';
import ReactDOM from 'react-dom/client';
import Header from './components/Header.js'
import Body from './components/Body.js';
import RestaurantCard from './components/RestaurantCard.js';
// Restaurant data: each object supplies the props shown by RestaurantCard.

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

//creating the components and fold structure 
//1.match the Component name and the file name always , as it is industry standard 
//and also .js and .jsx are the same , it hardly mattters ,both are same 


//hardcoded data we dont keep it in the components file 
//2 types of import and 2 types of export i.e. named export and the default export 
//in one file i can only have 1 default export only ;


//if we want to export multiple values from the same file , we need to use the named export 
