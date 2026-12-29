import { useState } from 'react';
import NightSky from './NightSky';
import GiftBox from './GiftBox';
import MinhBoy from './MinhBoy';
import '../styles/welcome.css';

export default function WelcomeScreen({ onNext }) {
  const [opening, setOpening] = useState(false);

  const handleOpen = () => {
    if (opening) return;
    setOpening(true);
    setTimeout(() => onNext(), 700);
  };

  return (
    <div className="welcome screen screen--enter">
      {/* Bầu trời đêm: trăng góc phải trên, không che chữ */}
      <NightSky
        showMoon={true}
        moonX={0.78}
        moonY={0.14}
        starDensity="high"
        opacity={1}
      />

      {/* Ánh sáng mặt đất nhẹ */}
      <div className="welcome__ground-glow" aria-hidden="true" />

      {/* Vệt sáng trăng chiếu xuống vật thể */}
      <div className="welcome__moonbeam" aria-hidden="true" />

      {/* Nội dung chính */}
      <div className="welcome__content">
        {/* Hộp quà */}
        <div className="welcome__gift-wrap">
          <div className="welcome__gift-glow" aria-hidden="true" />
          <div className="welcome__gift">
            <GiftBox opening={opening} />
          </div>
        </div>

        {/* Chữ */}
        <div className="welcome__text">
          <h1 className="welcome__title">
            Cậu có vài phút dành cho tớ không?
          </h1>
          <p className="welcome__desc">
            Năm nay sắp qua rồi, nhưng trước khi bước sang năm mới, tớ có một điều nhỏ nhỏ muốn dành cho cậu.
          </p>
          <div className="welcome__btn-wrap">
            <button
              className="btn-primary"
              onClick={handleOpen}
              disabled={opening}
              aria-label="Mở món quà"
            >
              {opening ? 'Đang mở…' : 'Mở món quà'}
            </button>
          </div>
        </div>
      </div>

      <MinhBoy page="welcome" />
    </div>
  );
}
