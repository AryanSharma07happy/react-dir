const mongoose=require('mongoose')
const timestamps=require('mongoose-timestamps');
const Schema=mongoose.Schema
const BookSchema=new Schema({
    bookName:{
        type:String,
        required:true
    },
   bookId:{
       type:Number,
       required:true
   },
   isbnNo:{
       type:String,
       required:true
   },
   authorName:{
       type:String,
       required:true
   },
   price:{
       type:Number,
       required:true
   },
   createdAt:Date,
   updatedAt:Date
})
BookSchema.plugin(timestamps, {index: true})
const Book=mongoose.model('Book',BookSchema)
module.exports=Book;