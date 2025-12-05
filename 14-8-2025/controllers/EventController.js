const Event=require('../models/event');
async function addEvent(req,res){
    try {
        console.log(req.body, 'req.body');
        let event = new Event(req.body);
        await event.save();
        res.end("You have added a new event");
    } catch (error) {
        console.log(error);
    }
}
async function getEvent(req,res){
    try{
        let Events = await Event.find({});
        console.log(Events);
        res.json(Event);
    }catch(err){
        console.log(err);
        res.send("Server Error");
    }
}
module.exports={
    addEvent,
    getEvent
}