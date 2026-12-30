import React from "react";
class UserClass extends React.Component{
    constructor(props){
        super(props);
        this.state={
           count:0,
        };
        console.log(props.name+" child constructor");
    }
    componentDidMount(){
        console.log(this.props.name+ " child mount");
    }
    render(){
        console.log(this.props.name+ " child rendering");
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

//how to call the api in componentDidMount()
//befor ethat , inteview question , what happens when we call two components in the parent component 
//what is the execution order and why?
//refer to the screenshot home->nameste->nameste-stuff->mounting screenshot
//what it says is that , it has 2 phases ,i.e render phase and the commit phase by the react
//when two childs inserted 
//exectuion starts 
//parent onstructor
//parent render 
//child constructor
//child render 
//when this rendering phase , it also starts the child constructor of the second child and the rendering ,which is doing by react optimisation technique
//componentDidMount(react) actually ,batch the renders phase of these 2 childs
//So those 2 childs ,render pahse and the commi phase happens together,this is the optimisation of the react
//So first render phases for those and then commit phase of both
//render phase=constructor+render
//commit phase=DOm updates +ComponetDidMount
//react is doing this because,commit phase(dom manuplication is the expensive task) ,and th render phase is just the virtual dom and finding the diff , which is very fast (as it isthe js object), that is why it is fast (important)
//child2 constructor 
//child2 remder 
//then child1 component did mount
//child2 componentDidmount
//parent component did Mount
