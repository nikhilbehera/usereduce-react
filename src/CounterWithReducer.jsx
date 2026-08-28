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

const CounterWithReducer = () => {
    const[count, dispatch] = useReducer(ConstReducer, initialCount);
  return (
    <div>
        <p>count: {count}</p>
        <button onClick={() => dispatch("increment")}>Increment</button>
        <button onClick={() => dispatch("decrement")}>Decrement</button>
        <button onClick={() => dispatch("reset")}>Reset</button>
    </div>
  )
}

export default CounterWithReducer