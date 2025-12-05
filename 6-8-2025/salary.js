function grossSalary(bs) {
  return bs+bs*.80+9000;
}
function grossSalaryFaculty(bs){
    return bs+bs*.90+10000;
}
module.exports = {
    grossSalary,
    grossSalaryFaculty
};