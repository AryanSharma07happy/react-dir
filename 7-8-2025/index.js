const http= require('http');
const fs = require('fs');
const myServer = http.createServer((req,res)=>{
   let date =new Date();
   let myDate = date.toLocaleString();
   let msg = "one more request"+myDate + "\n";
   fs.appendFile('log.txt', msg + '\n', (err) => {
    if(err){
        console.log("Problem");
    }else{
        console.log("Request stored successfully");
        res.end("<h1>your request has been stored on server..")
    }
})
});
myServer.listen(3001,(err)=>{
    if (err) {
        console.log("there are some problem...");    
    }else{
        console.log("Server is running on 3000...");  
    }
})