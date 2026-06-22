import React, { useState, useEffect } from "react";

function StateComponent() {
    const [count, setCount] = useState(0);

    useEffect(() => {
        if (count < 0) {
            alert("Counter cannot be negative!");
            setCount(0);
        }
        if (count % 2 == 1) {
            alert("Counter is odd!");
        }
    }, [count]);

    return (
        <div>
            <h1>Counter: {count}</h1>
            <button onClick={() => setCount(count + 1)}>+</button>
            <button onClick={() => setCount(count - 1)}> - </button>
        </div>

    );

}

export default StateComponent;
