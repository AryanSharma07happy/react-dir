const express=require('express');
const user=require('./User.json');
const fs=require('fs');
const app=express();
app.use(express.json());
// GET PUT , DELETE,POST
app.get('/',(req,res)=>{
    console.log("this is get method");
    res.end("<h1>Hello World from Server....</h1>");
});
app.get('/user',(req,res)=>{
    res.json(user);
});
http://localhost:3000/user/10
app.get('/user/:id',(req,res)=>{
    let id=req.params.id;
    let users=user.find(u=>u.id==parseInt(id));
    if(users){
        res.json(users);
    }else{
        res.end("User not found");
    }
});
http://localhost:3000/user/find/email/akevern1@cmu.edu
app.get('/user/find/email/:email',(req,res)=>{
    let email=req.params.email;
    let users=user.find(u=>u.email==email);
    if(users){
        res.json(users);
    }else{
        res.end("User not found");
    }
});
app.post('/user/add',(req,res)=>{
   console.log(req.body,'req.body');
   user.push(req.body);
   //Now this user variable cantains 11 user,we will override this json data file
   fs.writeFile('./User.json',JSON.stringify(user),(err)=>{
       res.end("User added successfully");
   })
   res.end('');
});
//input as a parameter->
//input as a query String
app.put('/user/edit/:id',(req,res)=>{
    let id = req.params.id;//if request is hit from parameter
    //let id =req.query.id; //if request is coming from query string
    console.log(id);
    
    let users=user.findIndex(u=>u.id===parseInt(id));
    if(users){
        user[users].first_name="rohitSharma"
          fs.writeFile('./User.json',JSON.stringify(user),(err)=>{
        if(err){
            console.log(err);   
        }else{
            res.end('<h1>User updated successfully...</h1>');
        }
   })
    }else{
        res.end('</h1>User not found...')
    }
});
  app.delete('/user/delete/:id',(req,res)=>{
      let id=req.params.id;
      console.log(id);
        let users=user.findIndex(u=>u.id===parseInt(id));
        console.log(users);
        if(users!==-1){
            user.splice(users,1);//it will delete the user from the array
            fs.writeFile('./User.json',JSON.stringify(user),(err)=>{
                if(err){
                    console.log(err);
                }else{
                    res.end('<h1>User deleted successfully...</h1>');
                }
            })
        }else{
            res.end('</h1>User not found...')
        }
});
app.listen(3000,(err)=>{
    if(err){
        console.log("error....");
    }else{
        console.log("server is running on port 3000");
    }
})