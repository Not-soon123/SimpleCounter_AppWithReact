import { useState } from "react";
import './counter.css';

function Counter(){
   const [count, setcount] = useState("0");

  return(
     <div>
        <div className="counter-container">
            <h1>Counter-App</h1>
            {/*<div className="count-display">{count}</div>*/}
            <input className="count-display" 
            type="Text" 
            value={count}
            onChange={(e)=> setcount(Number(e.target.value))} />

            {/* Button group for increment, reset, and decrement actions */}
            
            <div className="button-group">
                <button onClick={() => setcount(count - 1)} className="btn decrement">-</button>
                <button onClick={() => setcount(0)} className="btn reset">Reset</button>

                <button onClick={() => setcount(count + 1)} className="btn increment">+</button>

                
            </div>
        </div>
      <footer><p>&copy; {new Date().getFullYear()} Made by Natan. All rights reserved.</p></footer>

    </div>)
}

export default Counter; 