import { useState } from 'react';
import WelcomeScreen from './components/WelcomeScreen';
import QuizGame from './components/QuizGame';
import Envelope from './components/Envelope';
import CountdownLock from './components/CountdownLock';
import './styles/global.css';

// Mốc mở khóa: 01/01/2027 00:00:00 ICT (UTC+7)
const UNLOCK_TS = new Date('2027-01-01T00:00:00+07:00').getTime();

function isUnlocked() {
  return Date.now() >= UNLOCK_TS;
}

/**
 * App — manages 3-screen flow:
 *   0: Welcome (gift box)
 *   1: Quiz game
 *   2: Letter (envelope → letter)
 *
 * Trước thời điểm 01/01/2027 00:00 ICT → hiển thị CountdownLock
 * Sau thời điểm đó → flow bình thường
 */
export default function App() {
  // Trạng thái khóa: true = đang khóa, false = đã mở
  const [locked, setLocked]   = useState(() => !isUnlocked());
  const [screen, setScreen]   = useState(0);
  const [exiting, setExiting] = useState(false);

  const goTo = (next) => {
    if (exiting) return;
    setExiting(true);
    setTimeout(() => {
      setScreen(next);
      setExiting(false);
    }, 400);
  };

  // Callback khi đồng hồ về 0 hoặc đã qua mốc
  const handleUnlock = () => setLocked(false);

  return (
    <div className="app">
      {/* Màn hình khóa đếm ngược – phủ toàn bộ app */}
      {locked && <CountdownLock onUnlock={handleUnlock} />}

      {/* Nội dung thật – chỉ render khi đã mở khóa */}
      {!locked && screen === 0 && (
        <WelcomeScreen key="welcome" onNext={() => goTo(1)} />
      )}
      {!locked && screen === 1 && (
        <QuizGame key="quiz" onNext={() => goTo(2)} />
      )}
      {!locked && screen === 2 && (
        <Envelope key="letter" />
      )}
    </div>
  );
}
