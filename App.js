import React from 'react';
import ReactDOM from 'react-dom/client';


//inside jsx we can use any kind of javascript using the {} curly braces.
const Title=()=>{
    return (
        <h1 className="head" tabIndex="5">
            Namste using jsx and the react component
        </h1>
    );
}

//**because title is a js variable we can use it inside the {} curly braces.
const HeadingComponent=()=>(
    <div id="container">
        <Title/>
        <Title></Title>
        {Title()}
        <h2>{100+200}</h2>
        <h1>hi this is the react component</h1>
    </div>
);

const root=ReactDOM.createRoot(document.getElementById("root"));
root.render(<HeadingComponent/>);

// important 
//when we try to access the endpoint 
//ex:const data=api.getdata();
// and try to use in the component like{data}
// then it will as if that api returns something but if the api is corrupted and some attacjer wants to know your browser cookies and all 
// for exmple:if someone have access to run the js in your browser ,he can know or do so many things in your laptop 
// as this is the js excecution , we might thing there is problem here as well, because some attacker can do that , but there is no problem like that here,
// beCacuse jsx sanitize the api data and it will not allow to run the js code in your browser, so it is safe to use the api data in the component like {data}
//jsx will escape that js code , it prevents cross side scripting attacks

//<Title/> can also be written  as <Title></Title> can also be written as {Title()}

//root.render what render doing ,replacing the code inside the root not appending