import { useState } from 'react';
import WelcomeScreen from './components/WelcomeScreen';
import QuizGame from './components/QuizGame';
import Envelope from './components/Envelope';
import './styles/global.css';

/**
 * App — manages 3-screen flow:
 *   0: Welcome (gift box)
 *   1: Quiz game
 *   2: Letter (envelope → letter)
 */
export default function App() {
  const [screen, setScreen] = useState(0);
  const [exiting, setExiting] = useState(false);

  const goTo = (next) => {
    if (exiting) return;
    setExiting(true);
    // Allow exit animation to run
    setTimeout(() => {
      setScreen(next);
      setExiting(false);
    }, 400);
  };

  return (
    <div className="app">
      {screen === 0 && (
        <WelcomeScreen
          key="welcome"
          onNext={() => goTo(1)}
        />
      )}
      {screen === 1 && (
        <QuizGame
          key="quiz"
          onNext={() => goTo(2)}
        />
      )}
      {screen === 2 && (
        <Envelope
          key="letter"
        />
      )}
    </div>
  );
}
