import { useState } from "react";
function Checkbox() {
    let [skill,setSkill]=useState([]);
    function handleChange(e){
        if(e.target.checked){
            setSkill([...skill,e.target.id]);
        }else{
            setSkill(skill.filter(s=>s!==e.target.id));
        }

    }
    return(
        <div>
            <input type="Checkbox" id="B.Tech" onChange={handleChange}></input>
            <label htmlFor="B.Tech">B.Tech</label>
            <input type="Checkbox" id="M.Tech" onChange={handleChange}></input>
            <label htmlFor="M.Tech">M.Tech</label>
            <input type="Checkbox" id="P.hd" onChange={handleChange}></input>
            <label htmlFor="P.hd">P.hd</label>
            <h2>you have selected {skill.toString()}</h2>
        </div>
    )
}
export default Checkbox;