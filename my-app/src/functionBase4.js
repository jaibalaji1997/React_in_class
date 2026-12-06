import { useState   } from "react";
function Normal4(){
    const[users,setUser]= useState([{name:'jaibalaji',salary:300000},{name:'UV',salary:4364}])
    return(
        <>
        <table>
            <tr>
                <th>Name</th>
                <th>Salary</th>
            </tr>
            {users.map(userDetails => (
                <tr>
                 <td>{userDetails.name}</td>
                 <td>{userDetails.salary}</td>
                </tr>
                   
            ))}
        </table>
        </>
    )
}
export default Normal4;