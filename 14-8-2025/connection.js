const mongoose=require('mongoose')

async function connect(){
    try{
        await mongoose.connect('mongodb://localhost:27017/merntranning2025');
        console.log("Connected to MongoDB");
    }catch(err){
        console.error("Error connecting to MongoDB:", err);
    }
}

module.exports=connect;