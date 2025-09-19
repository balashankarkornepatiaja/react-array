import {useState} from "react"

function HelloWorld() {
    const [name, setname] =useState("BASH");
    return <div>
        <input type="text" onChange={(e)=> setname(e.target.value)}/><br></br>
       <h1> hello component function Mr. {name}</h1>
    </div>
}
export default HelloWorld