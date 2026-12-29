/**
 * BoyCharacter – Nhân vật chibi SVG xuyên suốt website.
 *
 * Cấu trúc SVG chia nhóm rõ ràng:
 *   boy-shadow   – bóng dưới chân
 *   boy-legs     – chân + giày
 *   boy-body     – thân áo khoác navy, khăn, cánh tay
 *   boy-arm-group--left / --right  – tay trái / tay phải (thay đổi theo pose)
 *   boy-head     – đầu, tóc, mặt, mắt, miệng, má
 *
 * Poses:
 *   'idle'         – đứng bình thường, hai tay thả
 *   'wave'         – tay phải giơ cao vẫy
 *   'happy'        – tay hai bên dang rộng, miệng mở
 *   'shy'          – tay trái đưa lên che miệng
 *   'offer-letter' – hai tay giữ phong bì đưa về phía người xem ← POSE TRAO THƯ
 */

import '../styles/boycharacter.css';

/* ─── Palette ──────────────────────────────────────────── */
const C = {
  /* Da */
  skin:        '#ffd9bd',
  skinMid:     '#efb98f',
  skinDark:    '#d98f72',
  blush:       '#f0a0a0',
  /* Tóc */
  hair:        '#5c3d1e',
  hairLight:   '#7a5230',
  /* Mắt */
  eyeWhite:    '#ffffff',
  eyeIris:     '#3d2010',
  eyePupil:    '#1a0a00',
  eyeShine:    '#ffffff',
  /* Áo khoác navy */
  coat:        '#1e3560',
  coatDark:    '#152848',
  coatLight:   '#2a4f80',
  coatSheen:   '#304e78',
  /* Áo trong kem */
  inner:       '#f5efe4',
  innerDark:   '#e0d5c2',
  /* Khăn đỏ rượu */
  scarf:       '#762f42',
  scarfDark:   '#5a2232',
  scarfLight:  '#9a4055',
  /* Quần */
  trouser:     '#1f2d42',
  trouserL:    '#2c3f58',
  /* Giày */
  shoe:        '#1a140e',
  shoeL:       '#2e221a',
  /* Phong bì */
  envBody:     '#f5efe4',
  envBorder:   '#c9a86c',
  envFold:     '#e8dece',
  envSeal:     '#8c2535',
  envSealDark: '#5a1520',
  /* Ngôi sao áo */
  star:        '#e8cc96',
};

/* ─── Defs (gradient) dùng chung ───────────────────────── */
function Defs() {
  return (
    <defs>
      {/* Da mặt */}
      <radialGradient id="bc-skin" cx="35%" cy="28%" r="85%">
        <stop offset="0%"   stopColor={C.skin} />
        <stop offset="72%"  stopColor={C.skinMid} />
        <stop offset="100%" stopColor={C.skinDark} />
      </radialGradient>
      {/* Áo khoác */}
      <linearGradient id="bc-coat" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%"   stopColor={C.coatLight} />
        <stop offset="55%"  stopColor={C.coat} />
        <stop offset="100%" stopColor={C.coatDark} />
      </linearGradient>
      {/* Phong bì */}
      <linearGradient id="bc-env" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%"   stopColor="#fdfaf4" />
        <stop offset="100%" stopColor={C.envBody} />
      </linearGradient>
      {/* Bóng */}
      <radialGradient id="bc-shadow" cx="50%" cy="50%" r="50%">
        <stop offset="0%"   stopColor="rgba(0,0,0,0.22)" />
        <stop offset="100%" stopColor="rgba(0,0,0,0)" />
      </radialGradient>
    </defs>
  );
}

/* ─── Ngôi sao nhỏ thêu trên áo ───────────────────────── */
function CoatStar({ cx, cy, r = 5 }) {
  const pts = Array.from({ length: 5 }, (_, i) => {
    const a  = (i * 72 - 90) * (Math.PI / 180);
    const b  = (i * 72 - 90 + 36) * (Math.PI / 180);
    return `${cx + r * Math.cos(a)},${cy + r * Math.sin(a)} ${cx + r * 0.42 * Math.cos(b)},${cy + r * 0.42 * Math.sin(b)}`;
  }).join(' ');
  return <polygon points={pts} fill={C.star} opacity="0.9" />;
}

/* ─── Bóng dưới chân ───────────────────────────────────── */
function Shadow({ cx, cy }) {
  return <ellipse className="boy-shadow" cx={cx} cy={cy} rx="52" ry="9" fill="url(#bc-shadow)" />;
}

/* ─── Chân + giày ──────────────────────────────────────── */
function Legs({ cx, cy }) {
  return (
    <g className="boy-legs">
      {/* Ống quần trái */}
      <path
        d={`M${cx-24} ${cy} Q${cx-26} ${cy+22} ${cx-23} ${cy+42}`}
        fill="none" stroke={C.trouser} strokeWidth="20" strokeLinecap="round"
      />
      {/* Ống quần phải */}
      <path
        d={`M${cx+6} ${cy} Q${cx+8} ${cy+22} ${cx+5} ${cy+42}`}
        fill="none" stroke={C.trouser} strokeWidth="20" strokeLinecap="round"
      />
      {/* Nếp quần */}
      <line x1={cx-24} y1={cy+4}  x2={cx-23} y2={cy+40} stroke={C.trouserL} strokeWidth="1" opacity="0.4" />
      <line x1={cx+6}  y1={cy+4}  x2={cx+5}  y2={cy+40} stroke={C.trouserL} strokeWidth="1" opacity="0.4" />

      {/* Giày trái */}
      <ellipse cx={cx-21} cy={cy+49} rx="15" ry="8" fill={C.shoe} />
      <ellipse cx={cx-24} cy={cy+47} rx="11" ry="6" fill={C.shoeL} />
      <ellipse cx={cx-21} cy={cy+46} rx="8"  ry="3" fill="rgba(255,255,255,0.08)" />
      {/* Giày phải */}
      <ellipse cx={cx+9}  cy={cy+49} rx="15" ry="8" fill={C.shoe} />
      <ellipse cx={cx+12} cy={cy+47} rx="11" ry="6" fill={C.shoeL} />
      <ellipse cx={cx+9}  cy={cy+46} rx="8"  ry="3" fill="rgba(255,255,255,0.08)" />
    </g>
  );
}

/* ─── Thân áo khoác (không tay) ────────────────────────── */
function Body({ cx, cy }) {
  // Thân đối xứng hoàn toàn quanh cx
  // Vai rộng 32px mỗi bên → tổng 64px
  return (
    <g className="boy-body">
      {/* Thân áo khoác chính – đối xứng quanh cx */}
      <path
        className="boy-coat"
        d={`M${cx-32} ${cy}
            Q${cx-38} ${cy+18} ${cx-34} ${cy+54}
            L${cx+34} ${cy+54}
            Q${cx+38} ${cy+18} ${cx+32} ${cy}`}
        fill="url(#bc-coat)"
      />
      {/* Áo trong kem – viền cổ chữ V đối xứng quanh cx */}
      <path
        d={`M${cx-10} ${cy+2} L${cx} ${cy+22} L${cx+10} ${cy+2}`}
        fill={C.inner}
        stroke={C.innerDark}
        strokeWidth="0.6"
      />
      {/* Hàng khuy – căn giữa cx */}
      {[0, 1, 2].map(i => (
        <circle key={i}
          cx={cx} cy={cy+28 + i * 11}
          r="2.4" fill={C.star} opacity="0.75"
        />
      ))}
      {/* Viền ve áo – đối xứng */}
      <path
        d={`M${cx-32} ${cy} L${cx-10} ${cy+2} L${cx} ${cy+22} L${cx+10} ${cy+2} L${cx+32} ${cy}`}
        fill="none" stroke={C.coatSheen} strokeWidth="1.1" opacity="0.5"
      />
      {/* Túi ngực trái */}
      <rect x={cx-26} y={cy+32} width="14" height="10" rx="2" fill={C.coatDark} opacity="0.5" />
      {/* Ngôi sao thêu */}
      <CoatStar cx={cx-19} cy={cy+37} r={4} />

      {/* Khăn quàng cổ – đối xứng quanh cx */}
      <path
        d={`M${cx-16} ${cy-4}
            Q${cx-8}  ${cy+10}
              ${cx}    ${cy+8}
            Q${cx+8}  ${cy+10}
              ${cx+16} ${cy-4}
            Q${cx+10} ${cy-11}
              ${cx}    ${cy-9}
            Q${cx-10} ${cy-11}
              ${cx-16} ${cy-4}`}
        className="boy-scarf"
        fill={C.scarf}
      />
      {/* Nút thắt khăn – căn giữa cx */}
      <ellipse cx={cx} cy={cy+3} rx="7" ry="5.5" fill={C.scarfDark} />
      {/* Viền khăn */}
      <path
        d={`M${cx-16} ${cy-4} Q${cx} ${cy+8} ${cx+16} ${cy-4}`}
        fill="none" stroke={C.scarfLight} strokeWidth="0.9" opacity="0.4"
      />

      {/* Dải áo khoác dưới */}
      <path
        d={`M${cx-34} ${cy+54} Q${cx} ${cy+60} ${cx+34} ${cy+54}`}
        fill="none" stroke={C.coatSheen} strokeWidth="1" opacity="0.35"
      />
    </g>
  );
}

/* ─── Đầu + tóc + mặt ──────────────────────────────────── */
function Head({ cx, cy, happy = false, shy = false }) {
  return (
    <g className="boy-head">
      {/* Tóc sau (vẽ trước mặt) */}
      <ellipse cx={cx} cy={cy-8} rx="43" ry="46" fill={C.hair} />

      {/* Tai */}
      <ellipse className="boy-ear" cx={cx-41} cy={cy+6} rx="11" ry="14" fill="url(#bc-skin)" />
      <ellipse className="boy-ear" cx={cx+41} cy={cy+6} rx="11" ry="14" fill="url(#bc-skin)" />
      <ellipse cx={cx-41} cy={cy+6} rx="6.5" ry="8.5" fill={C.skinDark} opacity="0.3" />
      <ellipse cx={cx+41} cy={cy+6} rx="6.5" ry="8.5" fill={C.skinDark} opacity="0.3" />

      {/* Mặt */}
      <circle className="boy-face" cx={cx} cy={cy} r="43" fill="url(#bc-skin)" />

      {/* Tóc trên đỉnh */}
      <path
        className="boy-hair"
        d={`M${cx-43} ${cy-14}
            Q${cx-40} ${cy-55}
              ${cx}    ${cy-50}
            Q${cx+40} ${cy-55}
              ${cx+43} ${cy-14}
            Q${cx+36} ${cy-28}
              ${cx}    ${cy-24}
            Q${cx-36} ${cy-28}
              ${cx-43} ${cy-14}`}
        fill={C.hair}
      />
      {/* Mái tóc phủ trán – nét đặc trưng nhân vật gốc */}
      <path
        d={`M${cx-30} ${cy-26}
            Q${cx-14} ${cy-48}
              ${cx+8}  ${cy-42}
            Q${cx+24} ${cy-36}
              ${cx+30} ${cy-22}
            Q${cx+16} ${cy-32}
              ${cx}    ${cy-28}
            Q${cx-14} ${cy-32}
              ${cx-30} ${cy-26}`}
        fill={C.hairLight}
      />
      {/* Chỏm tóc ngắn phải */}
      <path
        d={`M${cx+6} ${cy-50} Q${cx+28} ${cy-62} ${cx+40} ${cy-46}`}
        fill="none" stroke={C.hair} strokeWidth="4" strokeLinecap="round"
      />

      {/* ── Mắt ── */}
      <g className="boy-eye-group">
        {/* Trái */}
        <ellipse className="boy-eye-white" cx={cx-15} cy={cy+2}  rx="10" ry="12" fill={C.eyeWhite} />
        <ellipse className="boy-eye"       cx={cx-15} cy={cy+3}  rx="5.5" ry="7" fill={C.eyeIris} />
        <ellipse                           cx={cx-15} cy={cy+3}  rx="3.5" ry="4.5" fill={C.eyePupil} />
        <circle  className="boy-eye-shine" cx={cx-12} cy={cy}    r="2.2" fill={C.eyeShine} />
        <circle                            cx={cx-17} cy={cy+4}  r="1"   fill={C.eyeShine} opacity="0.6" />
        {/* Lông mi trái */}
        <path d={`M${cx-25} ${cy-7} Q${cx-15} ${cy-15} ${cx-5} ${cy-7}`}
          fill="none" stroke={C.hair} strokeWidth="1.5" strokeLinecap="round" />

        {/* Phải */}
        <ellipse className="boy-eye-white" cx={cx+15} cy={cy+2}  rx="10" ry="12" fill={C.eyeWhite} />
        <ellipse className="boy-eye"       cx={cx+15} cy={cy+3}  rx="5.5" ry="7" fill={C.eyeIris} />
        <ellipse                           cx={cx+15} cy={cy+3}  rx="3.5" ry="4.5" fill={C.eyePupil} />
        <circle  className="boy-eye-shine" cx={cx+18} cy={cy}    r="2.2" fill={C.eyeShine} />
        <circle                            cx={cx+13} cy={cy+4}  r="1"   fill={C.eyeShine} opacity="0.6" />
        {/* Lông mi phải */}
        <path d={`M${cx+5} ${cy-7} Q${cx+15} ${cy-15} ${cx+25} ${cy-7}`}
          fill="none" stroke={C.hair} strokeWidth="1.5" strokeLinecap="round" />
      </g>

      {/* Lông mày */}
      <path className="boy-brow"
        d={`M${cx-25} ${cy-13} Q${cx-15} ${cy-20} ${cx-5} ${cy-13}`}
        fill="none" stroke={C.hair} strokeWidth="2.2" strokeLinecap="round"
      />
      <path className="boy-brow"
        d={`M${cx+5} ${cy-13} Q${cx+15} ${cy-20} ${cx+25} ${cy-13}`}
        fill="none" stroke={C.hair} strokeWidth="2.2" strokeLinecap="round"
      />

      {/* Mũi */}
      <ellipse className="boy-nose" cx={cx} cy={cy+14} rx="7" ry="5"
        fill={C.skinDark} opacity="0.45"
      />

      {/* Miệng */}
      {happy
        ? <path className="boy-smile"
            d={`M${cx-14} ${cy+24} Q${cx} ${cy+36} ${cx+14} ${cy+24}`}
            fill={C.scarfDark}
          />
        : <path className="boy-smile"
            d={`M${cx-12} ${cy+24} Q${cx} ${cy+34} ${cx+12} ${cy+24}`}
            fill="none" stroke={C.scarfDark} strokeWidth="2.2" strokeLinecap="round"
          />
      }

      {/* Má hồng */}
      <ellipse className="boy-cheek" cx={cx-28} cy={cy+18} rx="9"  ry="6"  fill={C.blush} opacity="0.38" />
      <ellipse className="boy-cheek" cx={cx+28} cy={cy+18} rx="9"  ry="6"  fill={C.blush} opacity="0.38" />

      {/* Ánh sáng mặt */}
      <ellipse cx={cx-10} cy={cy-16} rx="16" ry="10"
        fill="rgba(255,255,255,0.1)"
      />
    </g>
  );
}

/* ─── Tay: IDLE (thả tự nhiên) ─────────────────────────── */
function ArmsIdle({ cx, cy }) {
  return (
    <g className="boy-arm-group">
      {/* Tay trái – gốc tại vai trái cx-32 */}
      <path className="boy-arm"
        d={`M${cx-32} ${cy+4} Q${cx-44} ${cy+22} ${cx-42} ${cy+46}`}
        fill="none" stroke="url(#bc-coat)" strokeWidth="18" strokeLinecap="round"
      />
      <ellipse cx={cx-42} cy={cy+50} rx="9" ry="7.5" fill="url(#bc-skin)" />
      {/* Tay phải – gốc tại vai phải cx+32 */}
      <path className="boy-arm"
        d={`M${cx+32} ${cy+4} Q${cx+44} ${cy+22} ${cx+42} ${cy+46}`}
        fill="none" stroke="url(#bc-coat)" strokeWidth="18" strokeLinecap="round"
      />
      <ellipse cx={cx+42} cy={cy+50} rx="9" ry="7.5" fill="url(#bc-skin)" />
    </g>
  );
}

/* ─── Tay: WAVE (giơ cao tay phải) ─────────────────────── */
function ArmsWave({ cx, cy }) {
  return (
    <g className="boy-arm-group boy-arm-group--wave">
      {/* Tay trái – thả */}
      <path className="boy-arm"
        d={`M${cx-32} ${cy+4} Q${cx-44} ${cy+22} ${cx-42} ${cy+46}`}
        fill="none" stroke="url(#bc-coat)" strokeWidth="18" strokeLinecap="round"
      />
      <ellipse cx={cx-42} cy={cy+50} rx="9" ry="7.5" fill="url(#bc-skin)" />
      {/* Tay phải – giơ vẫy */}
      <path className="boy-arm"
        d={`M${cx+32} ${cy+4} Q${cx+52} ${cy-8} ${cx+60} ${cy-32}`}
        fill="none" stroke="url(#bc-coat)" strokeWidth="18" strokeLinecap="round"
      />
      {/* Bàn tay phải – ngón xòe */}
      <ellipse cx={cx+62} cy={cy-36} rx="10" ry="9" fill="url(#bc-skin)" />
      {[[-12,-8],[-5,-12],[3,-12],[10,-8],[14,-2]].map(([dx,dy],i) => (
        <ellipse key={i}
          cx={cx+62+dx} cy={cy-36+dy}
          rx="3.5" ry="5" fill="url(#bc-skin)"
          transform={`rotate(${-30+i*15} ${cx+62+dx} ${cy-36+dy})`}
        />
      ))}
    </g>
  );
}

/* ─── Tay: HAPPY (dang rộng) ───────────────────────────── */
function ArmsHappy({ cx, cy }) {
  return (
    <g className="boy-arm-group boy-arm-group--happy">
      {/* Tay trái – dang sang trái + hơi lên */}
      <path className="boy-arm"
        d={`M${cx-32} ${cy+4} Q${cx-54} ${cy-4} ${cx-64} ${cy+14}`}
        fill="none" stroke="url(#bc-coat)" strokeWidth="18" strokeLinecap="round"
      />
      <ellipse cx={cx-66} cy={cy+16} rx="10" ry="8.5" fill="url(#bc-skin)" />
      {/* Tay phải – dang sang phải */}
      <path className="boy-arm"
        d={`M${cx+32} ${cy+4} Q${cx+54} ${cy-4} ${cx+64} ${cy+14}`}
        fill="none" stroke="url(#bc-coat)" strokeWidth="18" strokeLinecap="round"
      />
      <ellipse cx={cx+66} cy={cy+16} rx="10" ry="8.5" fill="url(#bc-skin)" />
    </g>
  );
}

/* ─── Tay: SHY (tay trái che miệng) ────────────────────── */
function ArmsShy({ cx, cy }) {
  return (
    <g className="boy-arm-group boy-arm-group--shy">
      {/* Tay trái – đưa lên che miệng */}
      <path className="boy-arm"
        d={`M${cx-32} ${cy+4} Q${cx-28} ${cy-8} ${cx-16} ${cy-12}`}
        fill="none" stroke="url(#bc-coat)" strokeWidth="17" strokeLinecap="round"
      />
      <ellipse cx={cx-14} cy={cy-14} rx="9" ry="8" fill="url(#bc-skin)" />
      {/* Tay phải – thả */}
      <path className="boy-arm"
        d={`M${cx+32} ${cy+4} Q${cx+44} ${cy+22} ${cx+42} ${cy+46}`}
        fill="none" stroke="url(#bc-coat)" strokeWidth="17" strokeLinecap="round"
      />
      <ellipse cx={cx+42} cy={cy+50} rx="9" ry="7.5" fill="url(#bc-skin)" />
    </g>
  );
}

/* ─── Phong bì (dùng trong pose offer-letter) ──────────── */
function LetterEnvelope({ cx, cy }) {
  return (
    <g className="boy-letter-envelope">
      {/* Bóng đổ phong bì */}
      <ellipse cx={cx} cy={cy+32} rx="38" ry="6"
        fill="rgba(0,0,0,0.18)"
      />
      {/* Thân phong bì */}
      <rect x={cx-36} y={cy-18} width="72" height="48" rx="5"
        fill="url(#bc-env)"
        stroke={C.envBorder} strokeWidth="1.4"
      />
      {/* Nắp phong bì – đường gấp rõ ràng */}
      <path
        d={`M${cx-36} ${cy-18} L${cx} ${cy+8} L${cx+36} ${cy-18}`}
        fill={C.envFold}
        stroke={C.envBorder} strokeWidth="1"
        opacity="0.85"
      />
      {/* Hai đường cạnh nắp */}
      <path
        d={`M${cx-36} ${cy-18} L${cx-36} ${cy+30}`}
        stroke={C.envBorder} strokeWidth="0.8" opacity="0.4"
      />
      <path
        d={`M${cx+36} ${cy-18} L${cx+36} ${cy+30}`}
        stroke={C.envBorder} strokeWidth="0.8" opacity="0.4"
      />
      {/* V-fold đáy */}
      <path
        d={`M${cx-36} ${cy+30} L${cx} ${cy+10} L${cx+36} ${cy+30}`}
        fill="none" stroke={C.envBorder} strokeWidth="0.8" opacity="0.4"
      />
      {/* Dấu sáp */}
      <circle cx={cx} cy={cy+8} r="10" fill={C.envSeal} />
      <circle cx={cx} cy={cy+8} r="7"  fill={C.envSealDark} opacity="0.5" />
      {/* Ngôi sao dấu sáp */}
      {(() => {
        const sx = cx, sy = cy+8, sr = 5;
        const pts = Array.from({ length: 5 }, (_, i) => {
          const a = (i * 72 - 90) * (Math.PI / 180);
          const b = (i * 72 - 90 + 36) * (Math.PI / 180);
          return `${sx+sr*Math.cos(a)},${sy+sr*Math.sin(a)} ${sx+sr*0.42*Math.cos(b)},${sy+sr*0.42*Math.sin(b)}`;
        }).join(' ');
        return <polygon points={pts} fill="#f8f0e0" opacity="0.85" />;
      })()}
      {/* Dòng kẻ chữ */}
      {[-4, 4, 12].map((dy, i) => (
        <line key={i}
          x1={cx-24} y1={cy+dy+16} x2={cx+24} y2={cy+dy+16}
          stroke={C.envBorder} strokeWidth="0.7" opacity="0.25"
        />
      ))}
      {/* Ánh sáng giấy */}
      <rect x={cx-32} y={cy-14} width="20" height="44" rx="4"
        fill="rgba(255,255,255,0.1)"
      />
    </g>
  );
}

/* ─── Tay: OFFER-LETTER (nâng phong bì về phía người xem) ─ */
function ArmsOffer({ cx, cy }) {
  return (
    <g className="boy-arm-group boy-arm-group--offer">
      {/* Cánh tay trái – gốc vai cx-32 */}
      <path className="boy-arm"
        d={`M${cx-32} ${cy+4} Q${cx-34} ${cy+28} ${cx-32} ${cy+54}`}
        fill="none" stroke="url(#bc-coat)" strokeWidth="18" strokeLinecap="round"
      />
      <ellipse cx={cx-31} cy={cy+58} rx="11" ry="8" fill="url(#bc-skin)" />
      <ellipse cx={cx-20} cy={cy+56} rx="4" ry="3"
        fill="url(#bc-skin)" transform={`rotate(-20 ${cx-20} ${cy+56})`}
      />

      {/* Cánh tay phải – gốc vai cx+32 */}
      <path className="boy-arm"
        d={`M${cx+32} ${cy+4} Q${cx+34} ${cy+28} ${cx+32} ${cy+54}`}
        fill="none" stroke="url(#bc-coat)" strokeWidth="18" strokeLinecap="round"
      />
      <ellipse cx={cx+31} cy={cy+58} rx="11" ry="8" fill="url(#bc-skin)" />
      <ellipse cx={cx+20} cy={cy+56} rx="4" ry="3"
        fill="url(#bc-skin)" transform={`rotate(20 ${cx+20} ${cy+56})`}
      />

      {/* Phong bì – nằm trên hai bàn tay */}
      <LetterEnvelope cx={cx} cy={cy+40} />
    </g>
  );
}

/* ─── Component chính ──────────────────────────────────── */
export default function BoyCharacter({ pose = 'idle', size = 160, style }) {
  const VW = 190;
  const VH = 230;

  // cx=86: tâm chung cho ĐẦU, CỔ và THÂN — tất cả đều dùng cx này
  const cx     = 86;
  const headCY = 80;   // tâm đầu: r=43 → đáy mặt tại y=123
  const bodyCY = 130;  // đỉnh thân (nơi cổ áo bắt đầu)
  const legCY  = 194;

  const isHappy = pose === 'happy';
  const isShy   = pose === 'shy';

  const animMap = {
    idle:          'bc-float 4s ease-in-out infinite',
    wave:          'bc-wave  0.85s ease-in-out infinite alternate',
    happy:         'bc-bounce 0.65s ease-in-out infinite alternate',
    shy:           'bc-float 5s ease-in-out infinite',
    'offer-letter':'bc-offer 3.5s ease-in-out infinite',
  };

  // ── Tính tọa độ cổ ──────────────────────────────────────
  // Đáy vòng tròn mặt: headCY + 43 = 123
  // Đỉnh cổ áo: bodyCY - 2 = 128
  // Cổ nằm từ y=116 (trong vùng mặt) đến y=132 (ăn vào cổ áo)
  //   → đầu sẽ đè lên nửa trên cổ, cổ áo đè lên nửa dưới
  const neckCX     = cx;         // thẳng hàng tuyệt đối với đầu và thân
  const neckTop    = headCY + 32; // 112 — dưới cằm, nằm trong đường tròn mặt
  const neckBottom = bodyCY + 4;  // 134 — ăn vào cổ áo
  const neckHalfW  = 11;          // nửa chiều rộng cổ

  return (
    <svg
      viewBox={`0 0 ${VW} ${VH}`}
      xmlns="http://www.w3.org/2000/svg"
      style={{
        width: 'auto',
        height: size,
        display: 'block',
        overflow: 'visible',
        animation: animMap[pose] || animMap.idle,
        ...style,
      }}
      aria-hidden="true"
    >
      <Defs />

      {/* 1. Bóng */}
      <Shadow cx={cx} cy={VH - 10} />

      {/* 2. Chân */}
      <Legs cx={cx} cy={legCY} />

      {/* 3. Thân áo (vai + áo + khăn) */}
      <Body cx={cx} cy={bodyCY} />

      {/* 4. CỔ — vẽ sau thân để đè lên cổ áo */}
      {/*    Hình thang: rộng hơn ở dưới (cổ áo) hẹp hơn ở trên (cằm) */}
      <path
        d={`
          M${neckCX - neckHalfW + 2} ${neckTop}
          C${neckCX - neckHalfW - 1} ${neckTop + 6}
           ${neckCX - neckHalfW - 2} ${neckBottom - 6}
           ${neckCX - neckHalfW - 2} ${neckBottom}
          L${neckCX + neckHalfW + 2} ${neckBottom}
          C${neckCX + neckHalfW + 2} ${neckBottom - 6}
           ${neckCX + neckHalfW + 1} ${neckTop + 6}
           ${neckCX + neckHalfW - 2} ${neckTop}
          Z
        `}
        fill="url(#bc-skin)"
      />
      {/* Bóng cạnh phải cổ cho chiều sâu */}
      <path
        d={`
          M${neckCX + neckHalfW - 2} ${neckTop}
          C${neckCX + neckHalfW + 1} ${neckTop + 6}
           ${neckCX + neckHalfW + 2} ${neckBottom - 6}
           ${neckCX + neckHalfW + 2} ${neckBottom}
          L${neckCX + neckHalfW - 1} ${neckBottom}
          Z
        `}
        fill={C.skinDark} opacity="0.22"
      />
      {/* Cổ áo navy che phần dưới cổ — tạo kết nối thân liền mạch */}
      <path
        d={`
          M${neckCX - neckHalfW - 6} ${bodyCY - 1}
          Q${neckCX - neckHalfW - 2} ${bodyCY + 3}
            ${neckCX - neckHalfW + 1} ${bodyCY + 8}
          L${neckCX + neckHalfW - 1} ${bodyCY + 8}
          Q${neckCX + neckHalfW + 2} ${bodyCY + 3}
            ${neckCX + neckHalfW + 6} ${bodyCY - 1}
          Z
        `}
        fill="url(#bc-coat)"
        opacity="0.95"
      />

      {/* 5. Tay */}
      {pose === 'idle'          && <ArmsIdle  cx={cx} cy={bodyCY} />}
      {pose === 'wave'          && <ArmsWave  cx={cx} cy={bodyCY} />}
      {pose === 'happy'         && <ArmsHappy cx={cx} cy={bodyCY} />}
      {pose === 'shy'           && <ArmsShy   cx={cx} cy={bodyCY} />}
      {pose === 'offer-letter'  && <ArmsOffer cx={cx} cy={bodyCY} />}

      {/* 6. Đầu — vẽ sau cùng, đè lên nửa trên cổ */}
      <Head cx={cx} cy={headCY} happy={isHappy} shy={isShy} />
    </svg>
  );
}
