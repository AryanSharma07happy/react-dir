const salary=require('../../salary')
function manageEmployeeSalary(salary) {
let a=salary.grossSalary(40000);
console.log(`Gross Salary: ${a}`);
let b=salary.grossSalaryFaculty(50000);
console.log(`Gross Salary for Faculty: ${b}`);
}