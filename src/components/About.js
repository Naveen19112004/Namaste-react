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
            <div>
            <h1>this is the nameste react web series</h1>
            <h2>This is the about page </h2>
            <User name={"naveen"} location={"Bangalore"}/>
            <UserClass name={"first"} location={"polavaram"}/>
            <UserClass name={"second"} location={"polavaram"}/>
        </div>
        );
    }

}

export default About;