"use client"

import { useState } from 'react'

interface CounterProps {
  startingCount: number;
}

export default function Counter({ startingCount }: CounterProps) {

const [count, setCount] = useState<number>(startingCount);

function handleIncrement() {
    setCount((prev) => prev + 1)
}

function handleDecrement() {
    setCount((prev) => prev - 1)

    if (count === 0) {
      setCount(0)
    }
}

function handleReset() {
    setCount(startingCount)
}

    
  return (
    <div className='max-w-2xl my-4 p-4 rounded-lg border border-green-400'>
    <h2 className='text-4xl mb-4 font-medium'>Counter</h2>
    <div className='flex items-center gap-2.5 mb-2.5'>
        <button className='bg-white cursor-pointer hover:bg-white/50 transition-colors duration-150 ease-in-out text-lg rounded-lg text-black border-green-500 py-1.5 px-3' onClick={handleDecrement}>Decrement</button>
        <span>{count}</span>
        <button className='bg-white cursor-pointer hover:bg-white/50 transition-colors duration-150 ease-in-out text-lg rounded-lg text-black border-green-500 py-1.5 px-3' onClick={handleIncrement}>Increment</button>
    </div>
    <button className='bg-white cursor-pointer hover:bg-white/50 transition-colors duration-150 ease-in-out text-lg rounded-lg text-black border-green-500 py-1.5 px-3' onClick={handleReset}>Reset</button>
    </div>
  )
} 
