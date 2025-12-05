const express=require('express')
const BookController=require('../controllers/BookController')
const router=express.Router()
//http://localhost:3000/add/book
router.post('/add/book',(req,res)=>{
    BookController.addBook(req,res)

})
router.get('/books',(req,res)=>{
    BookController.getBooks(req,res)
})
router.get('/book/:bookId',(req,res)=>{
    BookController.getBook(req,res)
})
router.put('/book/edit/:bookid',(req,res)=>{
    BookController.updateBook(req,res)
})
module.exports=router;