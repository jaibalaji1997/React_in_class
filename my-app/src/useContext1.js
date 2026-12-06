import { createContext,useContext, useState } from "react";
import UseContext2 from "./useContext2";
export const CreateUser = createContext();
function UseContext1(){
    const[watch,setwatch]=useState('redmi')
    return(
        <>
        <h1>this is useContext1</h1>
        <CreateUser.Provider value= {watch}>
            <UseContext2 />
        </CreateUser.Provider>
        </>
    )
}
export default UseContext1;
