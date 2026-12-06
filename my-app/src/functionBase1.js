import {  useState } from "react";
function Normal1 (){
    const [color,setcolor]= useState('red')
    return(
        <>
        <h1>paint color : {color}</h1>
        </>
    )
}
export default Normal1;