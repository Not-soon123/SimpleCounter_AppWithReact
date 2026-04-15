import { useState } from "react";
import './counter.css';

function Counter(){
   const [count, setcount] = useState(0);

  return(
     <div>
        <div className="counter-container">
            <h1>Counter-App</h1>
            <div className="count-display">{count}</div>

            {/* Button group for increment, reset, and decrement actions */}
            
            <div className="button-group">
                <button onClick={() => setcount(count - 1)} className="btn decrement">-</button>
                <button onClick={() => setcount(0)} className="btn reset">Reset</button>

                <button onClick={() => setcount(count + 1)} className="btn increment">+</button>

            </div>
        </div>
      
    </div>)
}

export default Counter; 