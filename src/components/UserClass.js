import React from "react";
class UserClass extends React.Component{
    constructor(props){
        super(props);
        this.state={
            userdata:{
                name:"naveen",
                location:"bangalore"
            },
        };
    }
    componentDidMount(){
        //api call 
        this.fetchData();
    }
    fetchData=async()=>{
        const data=await fetch("https://api.github.com/users/Naveen19112004");
        const json=await data.json();
        this.setState({
            userdata:json,
        });
        console.log(this.state.userdata);
    }
    componentDidUpdate(){
        console.log("componene did update is called now");
    }
    componentWillUnmount(){
        console.log("executed when it will be removed or before mounting the another component or simply beforeremoving this componnent");
    }
    render(){
    
        return (
            <div className="user-card">
               <h1>{"NAME : "+this.state.userdata.login}</h1>
               <h2>{"lOCATION: "+this.state.userdata.id}</h2>
               <h4>{"contact : "+this.state.userdata.user_view_type}</h4>
            </div>
        )
    }
}
export default UserClass;

//how to make the api call in class based component
//actually the flow is 
//parent constructor 
//parent render 
//child constructor (eith the dummy data)
//child render (reder with the dummy data)
//child componentdidmount (api call)->So setstate with the new data 
//new data ->so again re-renders ->Dom got updated 
//Now->componentDidUpdate is called (check the screenshot again(nameste assets ))
//Now->componetWillunmount is called , this is actually implemneted , when before,the componet is getting vanished ,that will be executed
//this i how react works 
