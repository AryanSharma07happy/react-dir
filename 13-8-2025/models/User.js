const mongoose=require('mongoose');
const timestamps = require('mongoose-timestamps');
const Schema = mongoose.Schema;

const UserSchema = new Schema({
   firstName: { type: String, required: true },
   lastName: { type: String, required: true },
    email: { type: String, required: true },
   password: { type: String, required: true },
   createdAt: Date,
   updatedAt: Date
});

UserSchema.plugin(timestamps,{index:true});

module.exports = mongoose.model('User', UserSchema);