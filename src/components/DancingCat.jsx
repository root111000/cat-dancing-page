import catImage from '../assets/images/cat.svg'
import AnimationControls from './AnimationControls'
import { useAnimation } from '../hooks/useAnimation'
import '../styles/animations.css'

function DancingCat() {
  const {
    isAnimating,
    animationCount,
    toggleAnimation,
    startAnimation,
    stopAnimation
  } = useAnimation()

  return (
    <div className="cat-container">
      <div className={`cat-wrapper ${isAnimating ? 'dancing' : ''}`}>
        <img
          src={catImage}
          alt="Dancing Cat"
          className="cat-image"
        />
      </div>

      <AnimationControls
        isAnimating={isAnimating}
        animationCount={animationCount}
        onToggle={toggleAnimation}
        onStart={startAnimation}
        onStop={stopAnimation}
      />
    </div>
  )
}

export default DancingCat