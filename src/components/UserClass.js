import React from "react";
class UserClass extends React.Component{
    constructor(props){
        super(props);
        this.state={
           count:0,
        };
    }
    render(){

        return (
            <div className="user-card">
                <h1>count:{this.state.count}</h1>
                <button onClick={()=>{
                    this.setState({
                        count:this.state.count+1,
                    });
                }}>Increment count </button>
               <h1>{"hi "+this.props.name}</h1>
               <h2>{this.props.location}</h2>
            </div>
        )
    }
}
export default UserClass;

//state updation in class component
//never update the state variables directly
//this.state.count=this.sate.count+1; dont do this 
//then how?
//this.setState({count:this.state.count+1})->then rerenders ->then changing the component
