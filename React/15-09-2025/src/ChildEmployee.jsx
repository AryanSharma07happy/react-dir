function ChildEmployee({emp}) {
    return (
        <div style={{ textAlign:"center", border: "2px solid black", margin: "20px", padding: "10px", width: "40%", height: "20%" }}>
            <p>Name: {emp.name}</p>
            <p>Age: {emp.age}</p>
            <p>Salary: {emp.salary}</p>
        </div>
    );
}
export default ChildEmployee;