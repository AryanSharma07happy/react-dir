
function ChildIntrest(props) {
  return (
  <>
   <h1>name is{props.principle} </h1>
   <h1> rate is {props.rate} and </h1>
    <h1> time is {props.time} </h1>
  
    <button onClick={()=>props.callsi(props.principle, props.rate, props.time)}>Simple Intrest</button>
    <button onClick={()=>props.callci(props.principle, props.rate, props.time)}>Compound Intrest</button>    
     
    </>
  );
}
export default ChildIntrest;