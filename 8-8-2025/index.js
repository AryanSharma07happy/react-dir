    const http=require('http');
const url =require('url')
const myServer=http.createServer((req,res)=>{
    let myurl=url.parse(req.url,true);
    console.log(myurl,'is the URL requested');
     console.log("First No",myurl.query.a);
     console.log("Second No",myurl.query.b);
     console.log("third No", myurl.query.c);
     
    switch(myurl.pathname){
        case '/':
             res.end('Hello this is home page');
             break
        case '/contact':
                res.end('Hello this is contact page');
                break;
        case '/about':
                res.end('Hello this is about page');
                break;
        case '/simpleInterest':
            let p=parseInt(myurl.query.a)        
            let r=parseInt(myurl.query.b)        
            let t=parseInt(myurl.query.c) 
            let si=p*r*t/100;
            res.end('simpleInterest ='+si);
            break;
        case '/average':
            let a=parseInt(myurl.query.a)        
            let b=parseInt(myurl.query.b)        
            let c=parseInt(myurl.query.c) 
            let avg=(a+b+c)/3;
            res.end('avg ='+avg);
            break;       
        default:
            res.end('<h1> Page not found</h1>');    
            
   }
});
myServer.listen(3000,(err)=>{
    if(err){
        console.log(err);
    }else{
        console.log('Server is running on port 3000');
    }
});