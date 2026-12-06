import { useState } from "react";
function FuncButton(){
    const[mobileBrand,setmob]= useState('samsung');
    const setmobolie = ()=>{
        setmob('vivo')
    }
    return(
        <>
        <button onClick={setmobolie}>click</button>
        <h1>{mobileBrand}</h1>
        </>
    )
}
export default FuncButton;