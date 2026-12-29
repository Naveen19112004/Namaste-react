import React from "react";
class UserClass extends React.Component{
    constructor(props){
        super(props);
        this.state={
           count:0,
        };
        console.log("child constructor");
    }
    componentDidMount(){
        console.log("child mount");
    }
    render(){
        console.log("child rendering");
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

//how the class component is mounted 
//Showing the cycle of the application (loading the component means mounting the component)
//how does the react class component works behind the scenes
//For example , if the about us page is loasding or rendering , it renders the jsx line by line
//and it has the class based componet , S it is called and it rendering 
//firstly for the class based component ->an instance is created ->what happens when this class called or intanisated 
//the constrictir is called (first thing)
//then render is called (second one )(console and check , if you wnat )

//Now make the About us functional component to the class based ,then understnad the lifecycle , we will undertsand the concepts much more cleareer
//first contructor->render ->child constructor->child render-componentDidMount(child)->componentDidMount(parent)
//above is the working mechanism
//ComponentDidMount(which executes after the component is mounted successfully)
//used to make the api calls 
//why did they make the api call in ComponentDidMount as like the useEffet in the functional component
//concept is also the asame
//because , we render the component first ,without depending on the api response
//we call it after the rendering the component