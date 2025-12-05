const express=require('express')

const students = require('../models/students');
const router=express.Router()

router.post('/student/add',async(req,res)=>{
    console.log(req.body);
    let student=new students(req.body);
    await student.save()
    res.end("<h1>Data has been saved...</h1>");
})
module.exports=router;