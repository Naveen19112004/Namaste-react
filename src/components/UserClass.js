import React from "react";
class UserClass extends React.Component{
    constructor(props){
        super(props);
    }
    render(){
        return (
            <div className="user-card">
               <h1>{"hi "+this.props.name}</h1>
               <h2>{this.props.location}</h2>
            </div>
        )
    }
}
export default UserClass;

//class baseed component 
//it is a js class ,retiurns the piece of jsx ,here render keyword returns teh jsx
//UserClass inherts the properties of the React.Component 
//whenever the instance of the class created , constriuctor is automatically called 
//whenever we want to props , this syntax is mandatory 
// constructor(props){
//         super(props);
//     }
//reasearch why??
//with the this keyword , you can access those variables at anywhere of the component like above 
