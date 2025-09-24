import { useRef, useState } from 'react'

function RefButton() {
  const [count, setCount] = useState(0)
  const [input, setInput] = useState('')
  const buttonRef = useRef(0)

  const refIncrement = () => {
    buttonRef.current += 1
    console.log('Объект ссылки', buttonRef)
    console.log('Ссылка', buttonRef.current)
  }

  return (
    <div>
      <h2>{count}</h2>
      <button onClick={() => setCount(count + 1)}>increment</button>
      <br />
      <br />
      <h2>{buttonRef.current}</h2>
      <button onClick={refIncrement}>no reload increment</button>
      <input value={input} onChange={(e) => setInput(e.target.value)} />
    </div>
  )
}

export default RefButton
