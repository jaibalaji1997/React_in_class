import Datapass2 from "./datapass2";
import { useState } from "react";
function DataPass1(){
    const[frontend,getdata]=useState('react')
    return(
        <>
        <h1>this is datapass 1</h1>
        <Datapass2 data={frontend}/>
        </>
    )
}
export default DataPass1;