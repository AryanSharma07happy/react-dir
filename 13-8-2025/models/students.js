const mongoose=require('mongoose');
const timestamps = require('mongoose-timestamps');
const Schema = mongoose.Schema;

const studentSchema = new Schema({
    name: { type: String, required: true },
    rollNo:{type:Number, required: true},
    adharcardNo:{type:String, required: true},
    mobileNo:{type:String, required: true},
    createdAt:Date,
    updatedAt:Date
});

studentSchema.plugin(timestamps,{index:true});

module.exports = mongoose.model('student', studentSchema);