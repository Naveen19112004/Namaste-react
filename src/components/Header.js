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
        <header className="sticky top-0 z-10 border-b border-orange-100 bg-white/95 shadow-sm backdrop-blur">
            <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3 sm:px-6">
                <Link to="/" className="flex items-center gap-3" aria-label="Nameste home">
                    <img className="h-12 w-12 rounded-2xl object-cover" src={LOGO_URL} alt="" />
                    <span className="text-xl font-extrabold tracking-tight text-orange-700">Nameste</span>
                </Link>
                <nav aria-label="Main navigation">
                    <ul className="flex flex-wrap items-center justify-end gap-2 text-sm font-semibold text-slate-700 sm:gap-5">
                        <li>
                            <span className={`rounded-full px-3 py-2 ${onlineStatus ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'}`}>
                                {onlineStatus ? 'Online' : 'Offline'}
                            </span>
                        </li>
                        <li><Link className="rounded-lg px-2 py-2 hover:bg-orange-50 hover:text-orange-700" to="/">Home</Link></li>
                        <li><Link className="rounded-lg px-2 py-2 hover:bg-orange-50 hover:text-orange-700" to="/about">About</Link></li>
                        <li><Link className="rounded-lg px-2 py-2 hover:bg-orange-50 hover:text-orange-700" to="/contact">Contact</Link></li>
                        <li><Link className="rounded-lg px-2 py-2 hover:bg-orange-50 hover:text-orange-700" to="/grocery">Grocery</Link></li>
                        <li><span className="px-2 py-2">Cart</span></li>
                        <li>
                            <button className="rounded-full bg-orange-600 px-4 py-2 text-white shadow-sm transition hover:bg-orange-700" onClick={handleLoginLogout}>
                                {btnNameReact}
                            </button>
                        </li>
                    </ul>
                </nav>
            </div>
        </header>
    );
};

export default Header;

