const math=require('./math');
const employee=require('./employee/salary');
console.log("we are going to start node js");
console.log(math);
console.log(typeof math);

math.subtract(5,6);
math.add(5,6);
employee(50000);