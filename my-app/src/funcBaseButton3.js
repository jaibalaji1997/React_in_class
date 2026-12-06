import { useState } from "react";
function FuncButton3(){
    const[applinces,setapp]=useState(['couch','ac','fridge','washingmechine'])
    const changData = ()=>{
        setapp([
            'mixer',
            'grinder',
            'tv',
            'hometheater'
        ])
    }
    return(
        <>
        <button onClick={changData}>Click</button>
        <table>
            <tr>
                <th>Applinces</th>
            </tr>
            {applinces.map(getdata =>(
                <tr>
                    <td>{getdata}</td>
                </tr>
            ))}

        </table>
        </>
    )
}
export default FuncButton3;