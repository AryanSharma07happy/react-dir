const express=require('express')
const EventController=require('../controllers/EventController')
const router=express.Router()
//http://localhost:3000/add/event
router.post('/add/event',(req,res)=>{
    EventController.addEvent(req,res)
})
router.get('/event',(req,res)=>{
    EventController.getEvent(req,res)
})
module.exports=router