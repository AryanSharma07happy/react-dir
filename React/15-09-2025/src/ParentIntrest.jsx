import ChildIntrest from "./ChildIntrest";
import {useState} from "react"


function ParentIntrest() {
    let [si, setSi] = useState(0);
let [ci, setCi] = useState(0);

    function SimpleIntrest(principle, rate, time) {
        
    si=(principle * rate * time / 100);
    setSi(si);
    alert(si);
    
}
function CompoundIntrest(principle, rate, time) {
    ci= principle * (Math.pow(1 + rate / 100, time)) - principle;
    setCi(ci);
    alert(ci);
}
  return (
  <>
    <h1>This is Parent Intrest Component</h1>
    <ChildIntrest principle="1000" rate="10" time="2" callsi={SimpleIntrest} callci={CompoundIntrest}> 
        <div>
            <button> Click here</button>
    </div>


    </ChildIntrest>
  </>
  );
}
export default ParentIntrest;