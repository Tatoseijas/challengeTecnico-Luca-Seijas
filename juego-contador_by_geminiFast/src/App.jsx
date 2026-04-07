import React, { useState, useEffect, useRef } from 'react';
import './App.css'; // Usaremos este archivo para los estilos

function App() {
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [gameState, setGameState] = useState('IDLE');
  const [timer, setTimer] = useState(5);
  const [message, setMessage] = useState('');
  const timerRef = useRef(null);

  const startSequence = () => {
    setGameState('PREPARING');
    setScore(0);
    setTimer(5);
    const steps = ["Preparados", "Listos", "Ya"];
    let currentStep = 0;
    setMessage(steps[currentStep]);

    const prepInterval = setInterval(() => {
      currentStep++;
      if (currentStep < steps.length) {
        setMessage(steps[currentStep]);
      } else {
        clearInterval(prepInterval);
        setGameState('PLAYING');
        startGameplayTimer();
      }
    }, 1000);
  };

  const startGameplayTimer = () => {
    timerRef.current = setInterval(() => {
      setTimer((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          setGameState('FINISHED');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  useEffect(() => {
    if (gameState === 'FINISHED' && score > highScore) {
      setHighScore(score);
    }
  }, [gameState, score, highScore]);

  return (
    <div className="container">
      <div className="card">
        <h1>Juego Contador</h1>
        <div className="scoreboard">
          <p>Récord: <strong>{highScore}</strong></p>
          <p>Puntaje: <strong>{score}</strong></p>
        </div>

        <div className="status-display">
          {gameState === 'PREPARING' && <h2 className="prep">{message}</h2>}
          {gameState === 'PLAYING' && <h2 className="timer">¡DALE! {timer}s</h2>}
          {gameState === 'FINISHED' && <h2 className="end">¡FIN!</h2>}
        </div>

        <button 
          className="btn-click"
          onClick={() => setScore(s => s + 1)}
          disabled={gameState !== 'PLAYING'}
        >
          CLICK AQUÍ
        </button>

        <button 
          className="btn-start"
          onClick={startSequence}
          disabled={gameState === 'PREPARING' || gameState === 'PLAYING'}
        >
          {gameState === 'FINISHED' ? 'Reiniciar' : 'Empezar'}
        </button>
      </div>
    </div>
  );
}

export default App;