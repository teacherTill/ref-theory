import React, { useEffect, useRef, useState } from 'react'

const RefTimer = () => {
  const timerRef = useRef(null)
  const [seconds, setSeconds] = useState(0)

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setSeconds((prev) => prev + 1)
    }, 1000)
  }, [])
  return <div>{seconds}</div>
}

export default RefTimer
