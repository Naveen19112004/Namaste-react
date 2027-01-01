import User from "./User.js";
import UserClass from "./UserClass.js";
import {Component} from "react";

class About extends Component{
    constructor(props){
        super(props);
        console.log("parent constructor");
    }
    componentDidMount(){
        console.log("parent mount");
    }
    render(){
        console.log("Parent render ");
        return (
            <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
                <section className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-10">
                    <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-600">About us</p>
                    <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">Welcome to Nameste</h1>
                    <p className="mt-3 max-w-2xl leading-relaxed text-slate-600">A small food discovery app built with React. Browse restaurants and explore what’s on their menus.</p>
                </section>
                <section className="mt-6">
                    <UserClass name={"first"} location={"polavaram"}/>
                </section>
            </main>
        );
    }

}

export default About;
