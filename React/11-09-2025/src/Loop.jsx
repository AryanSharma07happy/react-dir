function Loop() {
    let employees=[
        {
            empid:101,
            name:"ram kumar",
            salary:500
        },
        {
            empid:102,
            name:"Aadesh",
            salary:600
        },
        {
            empid:103,
            name:"Rohit Sharma",
            salary:699
        },
        {
            empid:104,
            name:"Mohit kumar",
            salary:399
        }

    ]
    return(
        <div>
            <table border="2px" width="40%">
                <tr>
                    <th>Emp ID</th>
                    <th>Emp Nmae</th>
                    <th>Emp Salary</th>
                </tr>
            
           {
            employees.map((employee)=>
            <tr>
                <td>{employee.empid}</td>
                <td>{employee.name}</td>
                <td>{employee.salary}</td>
            </tr>
            )
           }
           </table>
        </div>
    )
}
export default Loop;