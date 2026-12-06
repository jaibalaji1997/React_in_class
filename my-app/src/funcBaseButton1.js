import { useState } from "react";
function FuncButton1(){
    const [carDetails,setDetails]=useState({name:'hundai',price:2000000,fuelType:'cng and petrol'})
    const changeData = ()=>{
        setDetails({
            name:'kia',
            price:10000000,
            fuelType:'petrol',
        })
    }
    return(
        <>
        <button onClick={changeData}>Click to Change</button>
        <h1>car Name: {carDetails.name}</h1>
        <h1>Price: {carDetails.price}</h1>
        <h1>FuelType: {carDetails.fuelType}</h1>
        </>
    )
}
export default FuncButton1;