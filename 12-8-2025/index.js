const express=require('express');
const students=require('./student.json');
const fs=require('fs');
const app=express();
app.use(express.json());
app.get('/',(req,res)=>{
    res.send("Welcome to the Student API");
});
app.get('/students',(req,res)=>{

    res.json(students);
});
app.get('/students/find/:rollNo',(req,res)=>{
    let rollNo=parseInt(req.params.rollNo);
    let student=students.find(s=>s.rollNo===rollNo);
    if(student) {
        res.json(student);
    } else {
        res.status(404).send("Student not found");
    }
})

// http://localhost:3000/students=>return students data
// http://localhost:3000/students/2=>return student with roll_No =2
// http://localhost:3000/students/add=>add a new student
app.post('./students/add',(req,res)=>{
    console.log(req.body,'req.body');
    students.push(req.body);
    fs.writeFile('./students.json',JSON.stringify(students),(err)=>{
        res.end("Student added successfully");
    })
    res.end('');
});
// http://localhost:3000/edit/student/2=>edit student with roll_No =2
app.put('/edit/student/:rollNo',(req,res)=>{
    let rollNo=req.params.rollNo;
    let studentIndex=students.findIndex(s=>s.rollNo==rollNo);
    if(studentIndex!==-1) {
        students[studentIndex]=req.body;
        fs.writeFile('./students.json',JSON.stringify(students),(err)=>{
            if(err) {
                res.status(500).send("Error updating student");
            } else {
                res.send("Student updated successfully");
            }
        });
    } else {
        res.status(404).send("Student not found");
    }
});

// http://localhost:3000/delete/student/4=>delete student with roll_No =4

app.delete('/delete/student/:rollNo',(req,res)=>{
    let rollNo=req.params.rollNo;
    let studentIndex=students.findIndex(s=>s.rollNo==rollNo);
    if(studentIndex!==-1) {
        students.splice(studentIndex,1);
        fs.writeFile('./students.json',JSON.stringify(students),(err)=>{
            if(err) {
                res.status(500).send("Error deleting student");
            } else {
                res.send("Student deleted successfully");
            }
        });
    } else {
        res.status(404).send("Student not found");
    }
});

app.listen(3000,(err)=>{
    if(err) {
        console.error("Error starting server:", err);
    } else {
        console.log("Server is running on port 3000");
    }
});