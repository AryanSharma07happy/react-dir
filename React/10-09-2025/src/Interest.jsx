import { set } from 'mongoose';
import {useState} from 'react'
function Interest(){
    const [p, setP] = useState(0);
    const [r, setR] = useState(0);
    const [t, setT] = useState(0);
    const [si, setSi] = useState(0);
    const[ci,setCi]=useState(0);
    return(
        <div>
            <h2>Simple Interest Calculator</h2>
            <label>Principal:</label>
            <input type="number" value={p} onChange={(e) => setP(e.target.value)} />
            <br />
            <label>Rate:</label>
            <input type="number" value={r} onChange={(e) => setR(e.target.value)} />
            <br />
            <label>Time:</label>
            <input type="number" value={t} onChange={(e) => setT(e.target.value)} />
            <br />
            <button onClick={() => setSi((p * r * t) / 100)}>Calculate</button>
            <h3>Simple Interest: {si}</h3>

            <h2>Compound Interest: </h2>
        </div>
    )
}

export default Interest;