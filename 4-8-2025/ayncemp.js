let employees=[
    {
        empid: 1,
        empname: "John",
        emppost: "Developer"
    },
    {
        empid: 2,
        empname: "Jane",
        emppost: "Manager"
    },
    {
        empid: 3,
        empname: "Doe",
        emppost: "Designer"
    }
]
function getEmp(id){
    let pr = new Promise((resolve, reject) => {
        setTimeout(() => {
            let employee = employees.find((employee) => employee.empid === id);
            if(employee){
                resolve(employee);
            }else{
                reject("Employee not found");
            }

        }, 3000);
    });
    return pr;
}
function getBasicSalary(post){
    let pr = new Promise((resolve,reject) => {
        setTimeout(() => {
            let basicSalary;
            if(post === ""){
                reject("Invalid Employee ");
            }else{
                if(post === "Developer"){
                    basicSalary = 60000;
                }else{
                    basicSalary = 40000;
                }
            }
            resolve(basicSalary);
        }, 3000);
    });
    return pr;
}
function getGrossSalary(basicSalary){
    let pr= new Promise((resolve,reject)=>{
        setTimeout(() => {
            let gs=basicSalary+basicSalary*.90+8000;
            resolve(gs);
        }, 3000);
    });
    return pr;
}
async function manageEmployee(){
    try {
        let employee = await getEmp(1);
        console.log(employee);
        let basicSalary = await getBasicSalary(employee.emppost);
        console.log("Basic Salary: ", basicSalary);
        let grossSalary= await getGrossSalary(basicSalary)
        console.log(grossSalary);
    }catch(error){
        console.log(error);
    }
    
}
manageEmployee();
