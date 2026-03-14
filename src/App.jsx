import { useState } from 'react'
import './App.css'

function App() {

  const [count, setCount] = useState(0);

  const increase = () => {
    setCount(count + 1);
  }

  const decrease = () => {
    setCount(count - 1);
  }

  const reset = () => {
    setCount(0);
  }

  const increaseBy5 = () => {
    setCount(count + 5);
  }

  return (
    <div style={{ textAlign: "center", marginLeft: "30vw", marginTop: "15vh", border: "3px solid royalblue", width: "35vw" }}>
      <h1>Counter App</h1>
      <h2>{count}</h2>

      <button onClick={increase}>Increment +</button>
      <button onClick={decrease} style={{ margin: "10px" }}>Decrement -</button>
      <button onClick={reset} >Reset</button>
      <button onClick={increaseBy5} style={{ margin: "10px" }}>Increase + 5</button>
    </div>
  )
}

export default App
