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
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
               <p className="text-sm font-semibold text-slate-500">GitHub profile</p>
               <h2 className="mt-2 text-xl font-bold text-slate-900">{this.state.userdata.login ?? this.state.userdata.name}</h2>
               <p className="mt-1 text-slate-600">ID: {this.state.userdata.id}</p>
               <p className="mt-1 text-sm text-slate-500">Account type: {this.state.userdata.user_view_type}</p>
            </div>
        )
    }
}
export default UserClass;

    
