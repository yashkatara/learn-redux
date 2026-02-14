

import './App.css'
import { useDispatch, useSelector } from 'react-redux'
import { decrement, increment,reset } from './features/counter/counterSlice';
import { use } from 'react';

function App() {
  const count = useSelector((state) => state.counter.value)
  const dispatch = useDispatch();
 function handleIncrementClick(){
dispatch(increment())

 }

 function handleDecrementClick(){
dispatch(decrement())
 }

 function handleResetClick(){
  dispatch(reset())
 }
  return (
  
      <div className='container'>
        <button onClick={handleIncrementClick}>+</button>
        <p>Count: {count}</p>
        <button onClick={handleDecrementClick}>-</button>
        <br />
        <button onClick={handleResetClick}>Reset</button>
       
      </div>
      
    
  )
}

export default App
