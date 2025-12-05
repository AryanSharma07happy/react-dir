function Child(props){
    return(
        <>
      <h1> Name is {props.name} and age is {props.age}</h1>
        {props.children}
        <button onClick={()=>props.callMethod("Aryan")}>Click a Method in Parent</button>
        </>
    )
}
export default Child;
