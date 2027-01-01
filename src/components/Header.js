import {LOGO_URL} from '../utils/constants'
import {useState,useEffect} from "react";
import { Link } from 'react-router-dom';
import useOnlineStatus from '../utils/useOnlineStatus';
const Header = () => {
    const [btnNameReact,setbtnNameReact]=useState("Login");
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
        if (btnNameReact === 'Login') {
            login();
        } else {
            logout();
        }
    };

    console.log("Header render");
    const onlineStatus=useOnlineStatus();
    return (
        <div className="header">
            <div className="logo-container">
                <img className="logo" src={LOGO_URL} alt="Food logo" />
            </div>
            <div className="nav-items">
                <ul>
                    <li>Status: {onlineStatus?"Online":"Offline"}</li>
                    <li>
                        <Link to="/">Home</Link></li>
                    <li> <Link to="/about">About</Link></li>
                    <li><Link to="/contact">Contact</Link></li>
                    <li><Link to="/grocery">Grocery</Link></li>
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

