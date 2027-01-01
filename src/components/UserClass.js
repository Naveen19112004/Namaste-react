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

//never compare your react flow(class compomponent) with the functional components like useEffect is like useDidMount()(it is )
    
