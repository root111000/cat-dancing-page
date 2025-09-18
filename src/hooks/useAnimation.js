import { useState, useEffect } from 'react'

export function useAnimation() {
  const [isAnimating, setIsAnimating] = useState(false)
  const [animationCount, setAnimationCount] = useState(0)

  const toggleAnimation = () => {
    setIsAnimating(!isAnimating)
    if (!isAnimating) {
      setAnimationCount(prev => prev + 1)
    }
  }

  const startAnimation = () => {
    setIsAnimating(true)
    setAnimationCount(prev => prev + 1)
  }

  const stopAnimation = () => {
    setIsAnimating(false)
  }

  useEffect(() => {
    const handleKeyPress = (event) => {
      if (event.code === 'Space') {
        event.preventDefault()
        toggleAnimation()
      }
    }

    window.addEventListener('keydown', handleKeyPress)
    return () => {
      window.removeEventListener('keydown', handleKeyPress)
    }
  }, [isAnimating])

  return {
    isAnimating,
    animationCount,
    toggleAnimation,
    startAnimation,
    stopAnimation
  }
}