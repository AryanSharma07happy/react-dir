import { useState } from "react"
function First(){
    let [name,setName]=useState("Ravi")
    function add(a,b){
        alert(a+b)
    }
    function changeName(n){
        alert("change name")
        name=n
    }
return(
    <>
    <div>
    <h1>This is First Component</h1>
   <h1>Hello: {name}</h1>
    <button onClick={() => setName("John")}>Click Me</button>
    <h1>hi: {name}</h1>
    </div>
    </>
)
}
export default First;
   