import { set } from 'mongoose';
import {useState} from 'react'
function First(){
    
    let [fno,setFno]=useState(0);
    let [sno,setSno]=useState(0);
    let [result,setResult]=useState(0);
    function addNumber(){
        result= parseInt(fno)+parseInt(sno);
        setResult(result);
        
    }
    return(
        <div>
            First No <input type="text"  onChange={ (e)=> setFno(e.target.value)}placeholder="Enter Name"/><br/>
            <h4>you are Entering {fno}</h4>
            <br/>
            Second No<input type="text"  onChange={ (e)=> setSno(e.target.value)} placeholder="Enter Name"/><br/>
            <h4>you are Entering {sno}</h4>
            <br/>
            Result   <input type="text"  value={result} placeholder="Enter Name"/><br/>
            <br/>
            <button onClick={addNumber }>Add</button>
        </div>
    )
}
export default First;