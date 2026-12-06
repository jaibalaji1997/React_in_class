import DataPass3 from "./datapass3";
function Datapass2({data}){
    let getDatas = data
    return(
        <>
        <h1>this is datapass 2</h1>
        <DataPass3 data = {getDatas}/>
        </>
    )
}
export default Datapass2;