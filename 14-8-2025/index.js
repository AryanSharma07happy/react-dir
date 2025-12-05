const express=require('express')
const connect=require('./connection')
const book=require('./routes/Event')
const app=express()

app.use(express.json())
connect();
app.use(book)

app.listen(3000,(err)=>{
    if(err){
        console.log("Error starting server:", err)
    }else{
        console.log("Server started on port 3000")
    }
});