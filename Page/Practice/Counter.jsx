import {useState} from 'react'

function Counter() {
const [count,setCount]= useState(0);

function handleClick(){
    setCount(count+1);
    console.log(count+1);
}
        return (
            <div>
                <button onClick={handleClick}>count: {count}</button>
            </div>
        )
    }

    export default Counter
