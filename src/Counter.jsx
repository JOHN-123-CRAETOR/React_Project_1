import React, {useState} from 'react';



function Counter(){
const [count, setCount] = useState(0);


const increment = () => {
    setCount(count + 1);

}

const reset = () => {
    setCount(0);

}

const decrement = () => {
    setCount(count - 1);

}


return(<div>
         <p className="count">{count}</p>
        <div >
        <button className="btn" onClick={increment}>Increment</button>
        <button className="btn" onClick={reset}>Reset</button>
        <button className="btn" onClick={decrement}>Decrement</button>
        </div>
        </div>   
);
}
export default Counter;