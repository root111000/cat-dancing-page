function AnimationControls({ isAnimating, animationCount, onToggle, onStart, onStop }) {
  return (
    <div className="animation-controls">
      <div className="control-buttons">
        <button
          className="dance-button primary"
          onClick={onToggle}
          aria-label={isAnimating ? 'Stop dancing animation' : 'Start dancing animation'}
        >
          {isAnimating ? '⏸️ Stop Dancing' : '🕺 Start Dancing'}
        </button>

        <div className="secondary-buttons">
          <button
            className="control-btn start-btn"
            onClick={onStart}
            disabled={isAnimating}
            aria-label="Start animation"
          >
            ▶️
          </button>

          <button
            className="control-btn stop-btn"
            onClick={onStop}
            disabled={!isAnimating}
            aria-label="Stop animation"
          >
            ⏹️
          </button>
        </div>
      </div>

      <div className="animation-info">
        <p className="dance-count">
          🎵 Dances: <span className="count">{animationCount}</span>
        </p>
        <p className="keyboard-hint">
          💡 Press <kbd>Space</kbd> to toggle!
        </p>
      </div>
    </div>
  )
}

export default AnimationControls