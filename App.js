import React from 'react';
import ReactDOM from 'react-dom/client';

//React.createElement creates the object
//ReactDOM.createRoot coverts that object to the element because dom is responsible for making the things to which browser can understand.So , the element we can see on the browser
//reactelement is an object 

//React.createElement=>ReactElement=>ReactDOM.createRoot=>HTMLElement
// const heading=React.createElement(
//     "h1",
//     {id:"heading"},
//     "this is the h1 tag"
// );
//this is is core of the react which used to create element 
//but if we wanna make so many elements and even now , we feel that html is more easy than creating elemnet in react 
//So jsx came to existence

//JSX
//JSX is like html syntax or XML like Synatx
//jsx code is transpiled before it reaches the js engine
//transpiled=this code is converted to the code that browser or react can understand
//who is transpiling->parcel->Now is parcel doing itselft ->No
//Babel(takes our jsx and compiles it->converts it->react code and now that can be understood  by browser) is transpiling the code to the code that browser can understand


//jsx=>React.createElement=>ReactElement=>ReactDOM.createRoot=>HTMLElement
//babel is converting this jsx to React.createElement
// const jsxheading=<h1 id="heading">Nameste react  using jsx</h1>
//when you write the jsx in multiple lines we need to wrap it ,beacuse babel needs to understand where it started and where it ended

//anyway this is react element at the end

//React Element
const jsxheading=(<h1 className="heading" tabIndex="5">
    Nameste react  using jsx
    </h1>
    );
//here another important point to observe is that the synatax for the className and all got changes in the browser console ,if we observe , who is doing all that babal react together right

//React Component
// 1.Class based Component-old
// 2.Function based Component-new

//React functional components (it is simple js functions which returns some jsx elements)
//simply -if a fn returning the react element then that component is called as react functional component
const HeadingComponent=()=>{
    return <h1>Nameste react functional component</h1>;
}
//these 2 are same
const  HeadingComponent2=()=>(
<h1 className="heading">Nameste react functional component 2</h1>
);

const root=ReactDOM.createRoot(document.getElementById("root"));

root.render(jsxheading);
