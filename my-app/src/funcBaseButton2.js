import { useState } from "react";
function FuncButton2(){
    const[userDetails,setDetails]=useState({name:'hemathkumar',age:31,work:'artist'})
    const Change = ()=>{
        setDetails((value)=>({...value,name:'hemath'}))
    }
    return(
        <>
        <button onClick={Change}>Click</button>
        <h1>{userDetails.name}</h1>
        <h1>{userDetails.age}</h1>
        <h1>{userDetails.work}</h1>
        </>
    )
}
export default FuncButton2;