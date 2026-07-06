import React from 'react'
import  useCounter from './customhooks/useCounter'

export default function App(){
  const {increment, decrement, count, reset} = useCounter(0)
  return (
    <div>
      <h1>Counter: {count}</h1>
      <button onClick={increment}>+</button>
      <button onClick={decrement}>-</button>
      <button onClick={reset}>reset</button>
    </div>
  )
}
