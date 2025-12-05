const express=require('express')
const connect=require('./connection')
const students=require('./routes/student')
const User = require('./models/user');
const app=express();
app.use(express.json());

app.use(students);

connect()
// app.post("/add/student", async (req, res) => {
//     const student = new students(req.body);
//     await student.save();
//     res.send('Student added successfully');
// })
app.post('/add/user', async (req, res) => {

    let user = new User(req.body);
    console.log(user);
    
    await user.save();
    res.send('User added successfully');
})

app.listen(3000,(err)=>{
  if(err) {
    console.error('Error starting server:', err)
  }else{
    console.log('Server is running on port 3000')
  }
  
})