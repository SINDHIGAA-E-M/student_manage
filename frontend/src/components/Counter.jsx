import { useState } from "react";
import { Button } from "./ui/button";
import { useEffect } from "react";



function Counter(){
    const[count,setcount] = useState(0);
    function increase(){
        setcount(count+1);
    }
    function decrease(){
        setcount(count-1);
    }
    useEffect(()=>{
        console.log("Counter is loaded");
    },[count]);

    
    return(
        <>
        <h3>Counter app</h3>
        <p>{count}</p>
        <Button onClick={increase}>Increase</Button>
        <Button onDoubleClick={decrease}>Decrease</Button>
        </>

    )
}
export default Counter