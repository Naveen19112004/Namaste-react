import {useState } from "react";
const User=(props)=>{
    const [count,setcount]=useState(0);
    const [count1]=useState(1);
    return (
        <div className="user-card">
            <h1>count:{count}</h1>
            <h1>count1:{count1}</h1>
            <h1>{"hi "+ props.name}</h1>
            <h2>{props.location}</h2>
        </div>
    );
}
export default User;