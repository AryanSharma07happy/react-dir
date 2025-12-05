import {useState} from 'react'
function ConditionalRender() {
    let [show, setShow] = useState(true);
    return (
        <div>
            {show ? <h1>This is Conditional Rendering</h1> : <h1>This is not Conditional Rendering</h1>}
            <button onClick={() => setShow(!show)}>Toggle</button>
        </div>
    );
}