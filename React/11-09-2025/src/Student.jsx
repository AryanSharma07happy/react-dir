function Studentdetails(){
   let students=[
       {
           rollno:101,
           name:"ram",
           marks:50
       },
       {
           rollno:102,
           name:"Aadesh",
           marks:60
       },
       {
           rollno:103,
           name:"Rohit",
           marks:69
       },
       {
           rollno:104,
           name:"Mohit",
           marks:75
       },
       {
            rollno:105,
            name:"Suresh",
            marks:80
       },
       {
            rollno:106,
            name:"Ramesh",
            marks:90
       }


   ]
   return(
       <div>
           <h2 style={{textAlign:'center'}}>Student Details</h2>
           <table border="2px"  style={{textAlign:"center", width:"40%", margin:"auto", marginTop:"20px", height:"40px"}}>
               <tr>
                   <th>Roll No</th>
                   <th>Name</th>
                   <th>Marks</th>
               </tr>

           {
               students.filter((student)=>student.marks>70).map((student)=>
                   <tr>
                       <td>{student.rollno}</td>
                       <td>{student.name}</td>
                       <td>{student.marks}</td>
                   </tr>
               )
           }
           </table>
       </div>
   )
}
function App(){
  return(
    <div>
        <h1>We are using the name export</h1>
    </div>
  )
}
function App1(){
  return(
    <div>
        <h1>We are using the default one </h1>
    </div>
  )
}
// export default Studentdetails; default ma akk function pass kreaga or akk export kraga
// export {student app} named export ma akk sa jyada function use ker skta hai or usi name sa import krna pdaga
export default App1; 
export {Studentdetails,App}