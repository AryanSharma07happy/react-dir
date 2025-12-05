import ChildEmployee from "./ChildEmployee.jsx";
function ParentEmployee() {
    let employees = [
        {
            name: "John Pnadat",
            age: 30,
            salary:12000
        },
        {
            name: "Mohan khatri",
            age: 23,
            salary:15000
        },
        {
            name: "sohan pandat",
            age: 26,
            salary:10000
        },
        {
            name: "aadesh seria",
            age: 28,
            salary:19000
        },
    ]
return(
    <>
    <div>
    <h1 style={{textAlign:"center"}}>Employee Details</h1>
    {    
        employees.map((employee)=>(
        <ChildEmployee emp={employee}/>))
    }
    </div>
    </>
    )
}export default ParentEmployee;