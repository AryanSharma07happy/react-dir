const mongoose=require('mongoose')
const timestamps=require('mongoose-timestamps');
const Schema=mongoose.Schema
const EventSchema=new Schema({
    eventid:{
        type:Number,
        required:true
    },
    eventName:{
        type:String,
        required:true
    },
    eventType:{
        type:String,
        required:true
    },
    place:{
        type:String,
        required:true   
    },
    numberofDays:{
        type:Number,
        required:true
    },
    organisedBy:{
        type:String,
        required:true       
    },  
    createdAt:Date,
    updatedAt:Date
});
EventSchema.plugin(timestamps, {index: true});
const event=mongoose.model('Event', EventSchema);
module.exports=event;

