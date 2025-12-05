import Child from "./Child";
function show(name){
    alert(name)

}

function Parent(){
    return(
        <>
        <h1>We are justify</h1>
        <Child name="Ram" age="13" callMethod={show}>
            <div>
                <h1>We are in parent component</h1>
                <h2>Welcome to props intro </h2>
                <button>
                    Click here
                </button>
            </div>
        </Child>
        </>
    )
}
export default Parent;