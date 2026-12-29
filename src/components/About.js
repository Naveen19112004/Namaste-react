import User from "./User.js";
import UserClass from "./UserClass.js";
const About=()=>{
    return (
        <div>
            <h1>this is the nameste react web series</h1>
            <h2>This is the about page </h2>
            <User name={"naveen"} location={"Bangalore"}/>
            <UserClass name={"deeepak"} location={"polavaram"}/>
        </div>
    )
}
export default About;