import { useState } from "react";
function Normal3(){
    const[fruits,setfruit]=useState(['apple','orange','banana'])
    return(
        <>
        {fruits.map(fruits =>(
            <h1>{fruits}</h1>
        ))}
        </>
    )
}
export default Normal3;