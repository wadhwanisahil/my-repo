import { useEffect, useRef, useState } from 'react'

const TOTAL_SECONDS = 30

export default function CountdownLightSwitch() {
  const [theme, setTheme] = useState('light')
  const [timeLeft, setTimeLeft] = useState(TOTAL_SECONDS)
  const [running, setRunning] = useState(false)
  const [status, setStatus] = useState('Ready')
  const intervalRef = useRef(null)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])

  useEffect(() => {
    if (!running) return

    if (timeLeft <= 0) {
      setRunning(false)
      setStatus("Time's Up!")
      setTheme((current) => (current === 'light' ? 'dark' : 'light'))
      return
    }

    intervalRef.current = window.setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          window.clearInterval(intervalRef.current)
          intervalRef.current = null
          setRunning(false)
          setStatus("Time's Up!")
          setTheme((current) => (current === 'light' ? 'dark' : 'light'))
          return 0
        }
        return t - 1
      })
    }, 1000)

    return () => {
      window.clearInterval(intervalRef.current)
      intervalRef.current = null
    }
  }, [running, timeLeft])

  const progress = Math.min(1, Math.max(0, (TOTAL_SECONDS - timeLeft) / TOTAL_SECONDS))
  const progressPercent = Math.round(progress * 100)

  const handleStart = () => {
    setStatus('Running')
    if (timeLeft === 0) setTimeLeft(TOTAL_SECONDS)
    setRunning(true)
  }

  const handleReset = () => {
    setRunning(false)
    window.clearInterval(intervalRef.current)
    intervalRef.current = null
    setTimeLeft(TOTAL_SECONDS)
    setStatus('Ready')
  }

  const toggleTheme = () => {
    setTheme((current) => (current === 'light' ? 'dark' : 'light'))
    setStatus((current) => (current === "Time's Up!" ? current : 'Ready'))
  }

  return (
    <div className="app">
      <style>{`
        :root {
          --bg: #f7f5ff;
          --card: #ffffff;
          --text: #1b1b2f;
          --muted: #5b5b7a;
          --accent: #5c6fff;
          --accent-2: #ff6c6c;
          --border: rgba(27, 27, 47, 0.15);
          --shadow: 0 20px 40px rgba(15, 23, 55, 0.12);
        }

        .dark {
          --bg: #0b0b17;
          --card: rgba(255, 255, 255, 0.06);
          --text: #f6f6ff;
          --muted: rgba(255, 255, 255, 0.72);
          --accent: #7c9bff;
          --accent-2: #ff8686;
          --border: rgba(255, 255, 255, 0.12);
          --shadow: 0 20px 40px rgba(0, 0, 0, 0.6);
        }

        * {
          box-sizing: border-box;
        }

        body {
          margin: 0;
          font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          background: radial-gradient(circle at top, rgba(92, 111, 255, 0.18), transparent 50%),
            radial-gradient(circle at bottom, rgba(255, 108, 108, 0.16), transparent 55%),
            var(--bg);
          color: var(--text);
          min-height: 100vh;
          transition: background 0.4s ease, color 0.4s ease;
        }

        .app {
          max-width: 520px;
          margin: 4rem auto;
          padding: 2.2rem 1.8rem;
          background: var(--card);
          border: 1px solid var(--border);
          border-radius: 22px;
          box-shadow: var(--shadow);
          transition: background 0.4s ease, border 0.4s ease;
        }

        h1 {
          margin: 0 0 0.6rem;
          font-size: 2.1rem;
          letter-spacing: -0.02em;
        }

        p {
          margin: 0 0 1.2rem;
          color: var(--muted);
          line-height: 1.55;
        }

        .row {
          display: flex;
          flex-wrap: wrap;
          gap: 0.85rem;
          align-items: center;
        }

        .switch {
          border: 1px solid var(--border);
          border-radius: 999px;
          padding: 0.55rem 0.75rem;
          background: rgba(255, 255, 255, 0.35);
          cursor: pointer;
          user-select: none;
          font-weight: 600;
          color: var(--text);
          transition: background 0.25s ease, transform 0.15s ease;
        }

        .switch:active {
          transform: translateY(1px);
        }

        .timer {
          width: 100%;
          border-radius: 18px;
          padding: 1.2rem 1.4rem 1.3rem;
          background: rgba(255, 255, 255, 0.4);
          border: 1px solid var(--border);
          box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.12);
        }

        .timer-header {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          gap: 1rem;
        }

        .timer-header h2 {
          margin: 0;
          font-size: 1.25rem;
        }

        .status {
          font-size: 0.9rem;
          color: var(--muted);
        }

        .time {
          font-size: 3.6rem;
          font-weight: 700;
          letter-spacing: -0.02em;
          margin: 1rem 0 0.75rem;
        }

        .progress {
          height: 14px;
          width: 100%;
          background: rgba(27, 27, 47, 0.08);
          border-radius: 999px;
          overflow: hidden;
          border: 1px solid rgba(27, 27, 47, 0.12);
        }

        .progress__fill {
          height: 100%;
          width: ${progressPercent}%;
          background: linear-gradient(90deg, var(--accent), var(--accent-2));
          transition: width 0.2s ease;
        }

        .actions {
          display: flex;
          gap: 0.75rem;
          margin-top: 1.25rem;
          flex-wrap: wrap;
        }

        .btn {
          flex: 1 1 140px;
          padding: 0.75rem 1rem;
          border-radius: 999px;
          border: 1px solid var(--border);
          background: rgba(255, 255, 255, 0.25);
          color: var(--text);
          font-weight: 700;
          cursor: pointer;
          transition: background 0.25s ease, transform 0.15s ease;
        }

        .btn:active {
          transform: translateY(1px);
        }

        .btn:disabled {
          opacity: 0.4;
          cursor: not-allowed;
        }

        @media (max-width: 480px) {
          .app {
            margin: 2rem 1rem;
            padding: 1.8rem 1.4rem;
          }
        }
      `}</style>

      <header className="row" style={{ justifyContent: 'space-between' }}>
        <div>
          <h1>Countdown + Theme Toggle</h1>
          <p>
            Start the timer and watch the progress bar fill. When it reaches zero, the theme toggles automatically.
          </p>
        </div>
        <button className="switch" onClick={toggleTheme} type="button">
          {theme === 'light' ? '🌞 Light' : '🌙 Dark'}
        </button>
      </header>

      <section className="timer" aria-label="Countdown timer">
        <div className="timer-header">
          <h2>30s Countdown</h2>
          <span className="status">{status}</span>
        </div>

        <div className="time" aria-live="polite">
          {timeLeft.toString().padStart(2, '0')}s
        </div>

        <div className="progress" aria-label={`Progress: ${progressPercent}%`}>
          <div className="progress__fill" role="progressbar" aria-valuenow={progressPercent} aria-valuemin={0} aria-valuemax={100} />
        </div>

        <div className="actions">
          <button className="btn" onClick={handleStart} type="button" disabled={running && timeLeft > 0}>
            Start Timer
          </button>
          <button className="btn" onClick={handleReset} type="button">
            Reset Timer
          </button>
        </div>
      </section>

      <footer style={{ marginTop: '1.6rem', color: 'var(--muted)', fontSize: '0.85rem' }}>
        Tip: Try letting the timer run out to see the theme switch automatically.
      </footer>
    </div>
  )
}
