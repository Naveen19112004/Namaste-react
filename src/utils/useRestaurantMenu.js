import { MENU_API } from "./constants";
import {useEffect,useState} from "react";
const useRestaurantMenu=(resId)=>{
    const [resInfo,setresInfo]=useState(null);
    useEffect(()=>{
        const fetchData=async()=>{
            const response=await fetch("https://proxy.corsfix.com/?"+MENU_API+resId);
            const json=await response.json();
            setresInfo(json.data);
        };
        fetchData();
    },[resId]);
    return resInfo;
};
export default useRestaurantMenu;
