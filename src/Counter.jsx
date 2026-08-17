import { useReducer } from "react";

const initialState = {count: 0};

function reducer (state, action){
    switch (action.type){
        case 'increment': return { count: state.count + 1};
        case 'decrement': return { count: state.count - 1};
        case 'reset': return { count: 0};
        default: throw new Error ('Unknown action type');
    }
}


function Counter() {
    const [state, dispatch] = useReducer(reducer, initialState)
    return (
        <>
            <button className="bg-pink-600 text-white px-4 py-2 m-4" onClick={() => dispatch({type: 'increment'})}>+</button>
            <button className="bg-purple-600 text-white px-4 py-2 m-4" onClick={() => dispatch({type: 'reset'})}>Reset</button>
            <button className="bg-red-400 text-white px-4 py-2 m-4" onClick={() => dispatch({type: 'decrement'})}>-</button>
            <p> Count : {state.count} </p>
        </>
    )
}

export default Counter