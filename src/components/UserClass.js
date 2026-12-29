import React from "react";
class UserClass extends React.Component{
    constructor(props){
        super(props);
        this.state={
           count:0,
           count1:1,
        };
    }
    render(){

        return (
            <div className="user-card">
                <h1>count:{this.state.count}</h1>
                <h1>count1:{this.state.count1}</h1>
               <h1>{"hi "+this.props.name}</h1>
               <h2>{this.props.location}</h2>
            </div>
        )
    }
}
export default UserClass;

//see the difference in execution of the useState (usage of the useState)
//for the functional component ->component renders to the dom (terminlogy)
//for the class based component->instance of the component created to the dom
//mean the same thing ,terminology differes
