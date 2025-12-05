import Rdphoto from './assets/image.png'
import { useState } from 'react'
import './Assignment.css'

export default function Assignment() {
  const [count, setCount] = useState(0)

  return (
    <div className="container">
      <img src={Rdphoto} alt="Rdphoto" />
      <button onClick={() => setCount(count + 1)}>Click Me</button>
      <h1>Count: {count}</h1>
    </div>
  )
}
