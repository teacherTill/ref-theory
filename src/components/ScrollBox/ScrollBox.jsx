import { useRef } from 'react'

const ScrollBox = () => {
  const boxRef = useRef(null)
  const scrollToBottom = () => {
    boxRef.current.scrollTop = boxRef.current.scrollHeight
  }
  return (
    <div
      ref={boxRef}
      style={{
        width: '80vw',
        height: '200px',
        border: '2px solid black',
        overflow: 'scroll',
      }}
    >
      <button onClick={scrollToBottom}>scroll to bottom</button>
      <p>text</p>
      <p>tex2</p>
      <p>text</p>
      <p>text</p>
      <p>tex2</p>
      <p>text</p>
      <p>text</p>
      <p>tex2</p>
      <p>text</p>
      <p>text</p>
      <p>tex2</p>
      <p>text</p>
      <p>text</p>
      <p>tex2</p>
      <p>text</p>
      <p>text</p>
      <p>tex2</p>
      <p>text</p>
      <p>text</p>
    </div>
  )
}

export default ScrollBox
