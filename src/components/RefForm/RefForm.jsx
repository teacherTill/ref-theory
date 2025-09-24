import React, { useEffect, useRef } from 'react'

const RefForm = () => {
  const inputRef = useRef(null)

  const handleSubmit = () => {
    console.log('hi')
  }

  useEffect(() => {
    inputRef.current.focus()
  }, [])

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="name">name:</label>
      <input ref={inputRef} id="name" />
      <label htmlFor="password">password:</label>
      <input type="password" />
      <button type="submit">submit</button>
    </form>
  )
}

export default RefForm
