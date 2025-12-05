const math=require('../math');
function manageCalculator(){
    let a=math.add(5, 10);
    console.log(`Addition Result: ${a}`);

    let b=math.subtract(10, 5);
    console.log(`Subtraction Result: ${b}`);

    let c=math.divide(10, 2);
    console.log(`Division Result: ${c}`);
}
//module.exports=manageCalculator;
module.exports={
    manageCalculator
}
