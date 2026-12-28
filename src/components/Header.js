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

//Usestate 
// 1.always call hooks inside the component ,it s used to create the local varaible inside the component ,so always use inside the component 
// 2.call the useState on the top(good practice)
// 3. never use the useState inside the if else ->which can create the inconsistency (mentioned in the react documentation),inside the for loop as well,not inside a fn as well ,So try to keep it at the top ,which is main functional component only 

