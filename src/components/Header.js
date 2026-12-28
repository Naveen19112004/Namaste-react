import {LOGO_URL} from '../utils/constants'
import {useState,useEffect} from "react";
const Header = () => {
    const [btnNameReact,setbtnNameReact]=useState("Login");
    //if no dependency array->useEffect is called on every render of this component 
    // useEffect(()=>{
    //     console.log("header rendered");
    // })
    // //if empty dependency array->then only once ,when the component rendered for the first time 
    // useEffect(()=>{
    //     console.log("empty depency arrya")
    // },[])
    //if we put something in the depency arrya->then rendered only when the dependency changes(btnNameReact)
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

//UseEffect 
//whenever the the component renders ,the useEffect is called
//[]->depenedency array changes the  behaviour of the render
//[]->is actually not mandatory in the useEffect ,only callback is mandatory for the useEffect 