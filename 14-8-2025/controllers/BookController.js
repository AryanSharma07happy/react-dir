const Book=require('../models/Book')
async function addBook(req,res){
    try{
       console.log(req.body,'req.body');
       let book=new Book(req.body); 
       await book.save();
       res.end("<h1>Your has been Saved</h1>")
       
    }catch(err){
           console.log(err);
    }
}
async function getBooks(req,res){
    try{
        let books=await Book.find({});  //it will acess all the books
        console.log(books);
        
        res.json(books);
    }catch(err){
        console.log(err);
        res.status(500).send("Server Error");
    }
}
async function getBook(req,res){
    try{
        let bookid=req.params.bookid;     
        let book=await Book.findOne({bookid: bookid});
        if(book){
             res.json(book);
        }else{
            res.end("Book not found");
        }
       
    }catch(err){
        console.log(err);
        res.status(500).send("Server Error");
    }
}
async function updateBook(req,res){
    try{
        let bookid=req.params.bookid;
        let book=await Book.findOne({bookid:bookid});
        console.log(book)
        if(book){
           console.log(req.body);
              book.bookName=req.body.bookName;
           book.price=req.body.price;
           await book.save();
           res.end("Book updated successfully");
        }else{
            res.end("Book not found");
        
        }
    }catch(err){
        console.log(err);
      
    }
}

module.exports={
    addBook,
    getBooks,
    getBook,
    updateBook
}