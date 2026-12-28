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

