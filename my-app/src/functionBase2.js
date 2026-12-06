import { useState } from "react";
function Normal2(){
    const [profile,setPro]= useState({name:'seee',salary:30000})
    return(
        <>
        <h1>userName:{profile.name}</h1>
        </>
    )
}
export default Normal2;