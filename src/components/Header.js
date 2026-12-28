import { useRouteError } from 'react-router-dom';
import {LOGO_URL} from '../utils/constants'
import {useState,useEffect} from "react";
const Header = () => {
    const [btnNameReact,setbtnNameReact]=useState("Login");
    useEffect(()=>{
        console.log("empty depency arrya")
    },[btnNameReact]);

    const login = () => {
        setbtnNameReact('Logout');
    };

    const logout = () => {
        setbtnNameReact('Login');
    };

    const handleLoginLogout = () => {
        if (btnNameReact === 'Login') {
            login();
        } else {
            logout();
        }
    };

    console.log("Header render");
    return (
        <div className="header">
            <div className="logo-container">
                <img className="logo" src={LOGO_URL} alt="Food logo" />
            </div>
            <div className="nav-items">
                <ul>
                    <li>Home</li>
                    <li>About</li>
                    <li>Contact</li>
                    <li>Cart</li>
                    <li>
                        <button className="login" onClick={handleLoginLogout}>
                            {btnNameReact}
                        </button>
                    </li>
                </ul>
            </div>
        </div>
    );
};

export default Header;

//Route 
//reacter router dom(popular library)which is 6 ,6.4 right now 
//npm i react router dom
//how to use this 
//create the routing configuration first at the root level
//router provider component actually ,provides thodse configurations to our app
//using that componenet ,instaed of rendering the appLayout directly , to the root 
//just use appRouter provider component and pass the configurations that we created ,it works as expected 

//errorElement 
// useRouteError hook ,, use is the hook , it is conventianal in react ,basically every hook is a fn , which actually has some data about that route 
// when we console and check m we can see like this ,satus code and all ,So we can actually print and use them 