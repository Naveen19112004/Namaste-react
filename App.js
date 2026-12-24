import React from 'react';
import ReactDOM from 'react-dom/client';

//React Element
const heading=<h1 id="heading">hi this is the jsx element</h1>

const Title=()=>{
    return (
        <h1 className="head" tabIndex="5">
            Namste using jsx and the react component
        </h1>
    );
}

//React component(component composition) 
//->when we want write the component in another component then we can write like this(also called component composition.
const HeadingComponent=()=>(
    <div id="container">
        <Title/>
        <h1>hi this is the react component</h1>
    </div>
);

const root=ReactDOM.createRoot(document.getElementById("root"));
root.render(<HeadingComponent/>);