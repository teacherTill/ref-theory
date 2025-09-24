import { useRef } from 'react'

const AnimatedButton = () => {
  const buttonRef = useRef(null)

  const handleMouseMove = () => {
    const button = buttonRef.current
    if (button) {
      const x = Math.random() * (window.innerWidth - button.offsetWidth)
      const y = Math.random() * (window.innerHeight - button.offsetHeight)
      button.style.left = `${x}px`
      button.style.top = `${y}px`
    }
  }

  return (
    <button
      style={{
        position: 'absolute',

        transition: 'all 0.4s ease',
      }}
      onMouseMove={handleMouseMove}
      ref={buttonRef}
    >
      AnimatedButton
    </button>
  )
}

export default AnimatedButton
