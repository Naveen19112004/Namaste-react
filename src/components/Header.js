import {LOGO_URL} from '../utils/constants'
import {useState} from "react";
const Header = () => {
    const [btnNameReact,setbtnNameReact]=useState("Login");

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

    console.log("Header render");//to prove that this is rendered whenever the state variable got updated 
    //if const does not allow to update the varaible then how are we doing that 
    //actually when that fn is called setbtnNameReact(), it will find the diff and call right?, it caalls with the updated value 
    //and rerenders again, thsi is the core of react(very very fast )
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
