import {useState } from "react";
const User=(props)=>{
    const [count,setcount]=useState(0);
    const [count1]=useState(1);
    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm font-semibold text-slate-500">User profile</p>
            <h1 className="mt-2 text-xl font-bold text-slate-900">Hi {props.name}</h1>
            <p className="mt-1 text-slate-600">{props.location}</p>
            <div className="mt-4 flex gap-3 text-sm text-slate-600">
                <span className="rounded-lg bg-orange-50 px-3 py-2">Count: {count}</span>
                <span className="rounded-lg bg-slate-100 px-3 py-2">Count 1: {count1}</span>
            </div>
        </div>
    );
}
export default User;
