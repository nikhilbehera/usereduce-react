import React from 'react'
import { useReducer } from 'react'

const initialCount = 0;

const ConstReducer = (state, action) => {
    switch (action) {
        case "increment":
            return state + 1;
        case "decrement":
            return state - 1;
        case "reset":
            return initialCount;
        default:
            return state;
    }
}
const init = (initialValue) => {
    console.log("Init function called - this only runs once!");

    const saveCount = localStorage.getItem("count")
    if(saveCount !== null) {
        console.log("Found saved count:", saveCount);
        return parseInt(saveCount);
    }
    console.log("No saved count, using initial value:", initialValue)
    return initialValue;
};

const CounterWithInit = () => {
    const[count, dispatch] = useReducer(ConstReducer, initialCount, init);
  return (
    <div>
        <p>count: {count}</p>
        <button onClick={() => dispatch("increment")}>Increment</button>
        <button onClick={() => dispatch("decrement")}>Decrement</button>
        <button onClick={() => dispatch("reset")}>Reset</button>
    </div>
  )
}

export default CounterWithInit``