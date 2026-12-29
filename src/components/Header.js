import {LOGO_URL} from '../utils/constants'
import {useState,useEffect} from "react";
import { Link } from 'react-router-dom';
const Header = () => {
    // State is useful here because clicking the button changes the label on screen.
    const [btnNameReact,setbtnNameReact]=useState("Login");
    // This effect runs once when the component appears and again when the button label changes.
    useEffect(()=>{
        console.log("Login button state changed")
    },[btnNameReact]);

    const login = () => {
        setbtnNameReact('Logout');
    };

    const logout = () => {
        setbtnNameReact('Login');
    };

    const handleLoginLogout = () => {
        // This is a simple learning example: it changes the button text, not real account access.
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
                    <li>
                        <Link to="/">Home</Link></li>
                    <li> <Link to="/about">About</Link></li>
                    <li><Link to="/contact">Contac</Link></li>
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

