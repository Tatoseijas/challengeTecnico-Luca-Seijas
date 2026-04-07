import { useState, useRef } from "react";

const COUNTDOWN_MESSAGES = ["Preparados", "Listos", "Ya"];
const PLAY_DURATION_SEC = 5;

const PHASE = {
  IDLE: "idle",
  COUNTDOWN: "countdown",
  PLAYING: "playing",
  FINISHED: "finished",
};

export default function JuegoContador() {
  const [phase, setPhase] = useState(PHASE.IDLE);
  const [countdownMessage, setCountdownMessage] = useState("");
  const [clicks, setClicks] = useState(0);
  const [timeLeft, setTimeLeft] = useState(PLAY_DURATION_SEC);
  const [highScore, setHighScore] = useState(0);
  const [newRecord, setNewRecord] = useState(false);

  const timeoutRef = useRef(null);
  const intervalRef = useRef(null);
  const clicksRef = useRef(0);

  const stopAll = () => {
    clearTimeout(timeoutRef.current);
    clearInterval(intervalRef.current);
  };

  const endGame = () => {
    stopAll();
    setPhase(PHASE.FINISHED);
    const finalClicks = clicksRef.current;
    setClicks(finalClicks);
    setHighScore((prev) => {
      if (finalClicks > prev) {
        setNewRecord(true);
        return finalClicks;
      }
      setNewRecord(false);
      return prev;
    });
  };

  const startGame = () => {
    stopAll();
    clicksRef.current = 0;
    setClicks(0);
    setNewRecord(false);
    setTimeLeft(PLAY_DURATION_SEC);
    setPhase(PHASE.PLAYING);

    let remaining = PLAY_DURATION_SEC;
    intervalRef.current = setInterval(() => {
      remaining -= 1;
      setTimeLeft(remaining);
      if (remaining <= 0) {
        endGame();
      }
    }, 1000);
  };

  const handleStart = () => {
    stopAll();
    setPhase(PHASE.COUNTDOWN);
    setCountdownMessage(COUNTDOWN_MESSAGES[0]);

    timeoutRef.current = setTimeout(() => {
      setCountdownMessage(COUNTDOWN_MESSAGES[1]);
      timeoutRef.current = setTimeout(() => {
        setCountdownMessage(COUNTDOWN_MESSAGES[2]);
        timeoutRef.current = setTimeout(() => {
          startGame();
        }, 1000);
      }, 1000);
    }, 1000);
  };

  const handleClick = () => {
    if (phase === PHASE.PLAYING) {
      clicksRef.current += 1;
      setClicks(clicksRef.current);
    }
  };

  const isCountdown = phase === PHASE.COUNTDOWN;
  const isPlaying = phase === PHASE.PLAYING;
  const isStartDisabled = isCountdown || isPlaying;
  const isClickDisabled = !isPlaying;
  const timerClass = `score-card__value--timer${timeLeft <= 2 && isPlaying ? " urgent" : ""}`;

  return (
    <div className="game-shell">
      <h1 className="game-title">
        JUEGO<span>CONTADOR</span>
      </h1>

      <div className="scoreboard">
        <div className="score-card">
          <p className="score-card__label">Récord</p>
          <p className="score-card__value score-card__value--accent">{highScore}</p>
        </div>

        <div className="score-card">
          <p className="score-card__label">Puntaje</p>
          <p className="score-card__value">{clicks}</p>
        </div>

        <div className="score-card">
          <p className="score-card__label">Tiempo</p>
          <p className={timerClass}>{isPlaying ? timeLeft : PLAY_DURATION_SEC}s</p>
        </div>

        <div className="score-card">
          <p className="score-card__label">Estado</p>
          <p className="score-card__value score-card__value--status">
            {phase === PHASE.IDLE && "LISTO"}
            {phase === PHASE.COUNTDOWN && "CUENTA..."}
            {phase === PHASE.PLAYING && "¡JUGANDO!"}
            {phase === PHASE.FINISHED && "FIN"}
          </p>
        </div>
      </div>

      {isCountdown && (
        <div key={countdownMessage} className="countdown-display">
          {countdownMessage}
        </div>
      )}

      {phase === PHASE.FINISHED && newRecord && (
        <p className="highscore-flash">★ NUEVO RÉCORD ★</p>
      )}

      <button
        className="btn-click"
        onClick={handleClick}
        disabled={isClickDisabled}
        aria-label="Clickear"
      >
        {isPlaying ? "¡CLICK!" : "· · ·"}
      </button>

      <button
        className="btn-start"
        onClick={handleStart}
        disabled={isStartDisabled}
      >
        {isCountdown ? "INICIANDO..." : "INICIAR"}
      </button>
    </div>
  );
}