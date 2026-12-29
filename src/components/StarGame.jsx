/**
 * StarGame – "Bí mật dưới ánh trăng"
 * 3 thử thách liên tiếp + màn intro + màn finish.
 *
 * Thử thách 1 – Tìm sao thật:  12 sao, 5 target, nhặt đúng cả 5.
 * Thử thách 2 – Ghi nhớ chòm: 5 điểm sáng, nhớ thứ tự, chạm lại.
 * Thử thách 3 – Nối trái tim:  8 điểm, nối đúng thứ tự thành hình tim.
 */

import { useState, useRef, useEffect, useCallback } from 'react';
import NightSky from './NightSky';
import BoyCharacter from './BoyCharacter';
import '../styles/star-game.css';

/* ══════════════════════════════════════════════════
   HELPERS
══════════════════════════════════════════════════ */

function fiveStar(cx, cy, R, r) {
  return Array.from({ length: 10 }, (_, i) => {
    const a = (i * 36 - 90) * (Math.PI / 180);
    return `${cx + (i % 2 ? r : R) * Math.cos(a)},${cy + (i % 2 ? r : R) * Math.sin(a)}`;
  }).join(' ');
}

let _pid = 0;
function useParticles() {
  const [particles, setParticles] = useState([]);
  const timersRef = useRef(new Set());
  useEffect(() => () => { timersRef.current.forEach(clearTimeout); timersRef.current.clear(); }, []);
  const spawn = useCallback((x, y, emojis = ['✨','⭐','💛']) => {
    const items = emojis.map(emoji => ({
      id: ++_pid, emoji,
      x: x + (Math.random() - .5) * 55,
      y: y - 8,
      tx: `${(Math.random() - .5) * 70}px`,
      ty: `${-45 - Math.random() * 55}px`,
    }));
    setParticles(p => [...p, ...items]);
    const t = setTimeout(() => setParticles(p => p.filter(i => !items.some(n => n.id === i.id))), 1000);
    timersRef.current.add(t);
  }, []);
  return [particles, spawn];
}

function Particles({ list }) {
  return list.map(p => (
    <span key={p.id} className="sg-particle"
      style={{ left: p.x, top: p.y, '--tx': p.tx, '--ty': p.ty }}
      aria-hidden="true">{p.emoji}</span>
  ));
}

function Stagebar({ stage }) {          // stage: 1,2,3
  return (
    <div className="sg-stage-bar">
      {[1,2,3].map(s => (
        <div key={s} className={`sg-stage-bar__step${s<stage?' sg-stage-bar__step--done':s===stage?' sg-stage-bar__step--current':''}`} />
      ))}
      <span className="sg-stage-bar__label">{stage}/3</span>
    </div>
  );
}

function Bubble({ text }) {
  return (
    <div className="sg-bubble" role="note">
      <span className="sg-bubble__name">Bản sao nhỏ của Minh</span>
      <p>{text}</p>
    </div>
  );
}

/* Toàn bộ gradient dùng chung – định nghĩa MỘT lần ở root để tránh
   trùng lặp ID SVG giữa các màn hình (cũ: mỗi StarIcon tự sinh defs). */
function SgDefs() {
  return (
    <svg width="0" height="0" style={{ position:'absolute' }} aria-hidden="true" focusable="false">
      <defs>
        {/* Thử thách 1 – sao thật / giả sáng / thường */}
        <radialGradient id="sg-c1-target" cx="38%" cy="30%" r="70%">
          <stop offset="0%"   stopColor="#f0f8ff"/>
          <stop offset="50%"  stopColor="#d8e8ff"/>
          <stop offset="100%" stopColor="#8090c0"/>
        </radialGradient>
        <radialGradient id="sg-c1-decoy" cx="38%" cy="30%" r="70%">
          <stop offset="0%"   stopColor="#fffde0"/>
          <stop offset="55%"  stopColor="#e8d060"/>
          <stop offset="100%" stopColor="#a07820"/>
        </radialGradient>
        <radialGradient id="sg-c1-fake" cx="38%" cy="30%" r="70%">
          <stop offset="0%"   stopColor="#fff8e0"/>
          <stop offset="55%"  stopColor="#f0c040"/>
          <stop offset="100%" stopColor="#c08010"/>
        </radialGradient>
        {/* Sao node dùng chung (thử thách 2 & 3) */}
        <radialGradient id="sg-star-target" cx="40%" cy="30%" r="70%">
          <stop offset="0%"   stopColor="#fff8d6"/>
          <stop offset="55%"  stopColor="#f0d060"/>
          <stop offset="100%" stopColor="#c8900a"/>
        </radialGradient>
        <radialGradient id="sg-star-linked" cx="40%" cy="30%" r="70%">
          <stop offset="0%"   stopColor="#ffc0cb"/>
          <stop offset="55%"  stopColor="#e06080"/>
          <stop offset="100%" stopColor="#a02040"/>
        </radialGradient>
        <radialGradient id="sg-star-dim" cx="40%" cy="30%" r="70%">
          <stop offset="0%"   stopColor="#c8d4f0"/>
          <stop offset="55%"  stopColor="#7080b0"/>
          <stop offset="100%" stopColor="#304060"/>
        </radialGradient>
        {/* Thử thách 3 – ngôi sao tim */}
        <radialGradient id="sg-c3-heart" cx="40%" cy="30%" r="70%">
          <stop offset="0%"   stopColor="#ffd9e2"/>
          <stop offset="55%"  stopColor="#f07090"/>
          <stop offset="100%" stopColor="#a02040"/>
        </radialGradient>
        {/* Chìa khóa (KeyReward) */}
        <radialGradient id="kg-body" cx="35%" cy="30%" r="75%">
          <stop offset="0%"   stopColor="#fff8d0"/>
          <stop offset="40%"  stopColor="#f0c840"/>
          <stop offset="80%"  stopColor="#c89010"/>
          <stop offset="100%" stopColor="#a07008"/>
        </radialGradient>
        <radialGradient id="kg-ring" cx="40%" cy="35%" r="70%">
          <stop offset="0%"   stopColor="#fff0a0"/>
          <stop offset="50%"  stopColor="#e8b820"/>
          <stop offset="100%" stopColor="#9a6808"/>
        </radialGradient>
        <filter id="kg-glow">
          <feGaussianBlur stdDeviation="2.5" result="blur"/>
          <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>
    </svg>
  );
}

/* SVG ngôi sao dùng chung – dùng gradient từ <SgDefs/> duy nhất */
function StarIcon({ target = false, linked = false, heart = false, size = 40 }) {
  const fill = heart   ? 'url(#sg-c3-heart)'
             : linked  ? 'url(#sg-star-linked)'
             : target  ? 'url(#sg-star-target)'
             :           'url(#sg-star-dim)';
  return (
    <svg className="sg-star__svg" viewBox="0 0 48 48"
      style={{ width: size, height: size, display: 'block' }} aria-hidden="true">
      <circle cx="24" cy="24" r="17" fill={fill} opacity=".18" />
      <polygon points={fiveStar(24,24,15,6.5)} fill={fill} />
      <circle cx="24" cy="24" r="3" fill="rgba(255,255,255,.8)" />
    </svg>
  );
}

/* ══════════════════════════════════════════════════
   THỬ THÁCH 1 – Tìm sao thật (nâng cấp)
   22 sao, 6 target, tối đa 5 sai → gợi ý
══════════════════════════════════════════════════ */

// 22 vị trí – safe zone 14-86% ngang, 12-85% dọc, tâm cách nhau tối thiểu ~12%
// để vùng chạm 68px không chồng lên nhau
const C1_ALL = [
  {x:18,y:14},{x:40,y:12},{x:62,y:14},{x:82,y:13},{x:86,y:30},
  {x:84,y:48},{x:83,y:66},{x:72,y:82},{x:52,y:85},{x:34,y:83},
  {x:16,y:76},{x:14,y:58},{x:14,y:40},{x:17,y:24},
  {x:32,y:50},{x:52,y:42},{x:70,y:48},{x:46,y:65},
  {x:65,y:68},{x:38,y:30},{x:72,y:30},{x:52,y:24},
];
// 6 target – phân tán đều, không tập trung
const C1_TARGET_IDXS = new Set([2, 5, 9, 13, 16, 20]);

// Loại sao để phân biệt glow nhưng vẫn giống nhau
// 0=bình thường, 1=giả-sáng (glow nhanh giống target), 2=di chuyển nhẹ
const C1_TYPES = [
  0,0,2,0,1, // 0-4
  2,0,0,1,2, // 5-9
  0,1,0,2,0, // 10-14
  1,0,2,0,0, // 15-19
  2,0,        // 20-21
];

const C1_MSGS_OK = [
  'Đúng rồi! Tinh mắt đấy! ✨',
  'Tìm được nữa! 🌟',
  'Giỏi thật! Còn 3 nữa thôi! 💛',
  'Tuyệt! Chỉ còn 2 ngôi sao nữa!',
  'Gần xong rồi! 1 ngôi sao cuối cùng…',
  'Xuất sắc! Tìm hết rồi! 🌙',
];

function Challenge1({ onDone, spawnParticles }) {
  const [found,    setFound]    = useState(new Set());
  const [wrong,    setWrong]    = useState(null);
  const [wrongCnt, setWrongCnt] = useState(0);
  const [msg,      setMsg]      = useState('Tìm 6 ngôi sao đặc biệt đang ẩn trong bầu trời!');
  const [hint,     setHint]     = useState(false); // gợi ý sau 5 sai
  const wrongTimer = useRef(null);
  const doneTimer  = useRef(null);

  // Cleanup mọi timer khi rời màn
  useEffect(() => () => {
    clearTimeout(wrongTimer.current);
    clearTimeout(doneTimer.current);
  }, []);

  const C1_TOTAL = C1_TARGET_IDXS.size;

  const handleClick = (idx, e) => {
    if (found.has(idx)) return;
    if (C1_TARGET_IDXS.has(idx)) {
      const rect = e.currentTarget.getBoundingClientRect();
      spawnParticles(rect.left + rect.width/2, rect.top + rect.height/2);
      const nf = new Set([...found, idx]);
      setFound(nf);
      setMsg(C1_MSGS_OK[nf.size - 1]);
      setHint(false);
      if (nf.size === C1_TOTAL) doneTimer.current = setTimeout(onDone, 900);
    } else {
      clearTimeout(wrongTimer.current);
      setWrong(idx);
      const nc = wrongCnt + 1;
      setWrongCnt(nc);
      if (nc >= 5) {
        setMsg('Gợi ý: các sao thật có ánh sáng hơi xanh lam ở viền! 💙');
        setHint(true);
      } else {
        setMsg(`Không phải sao này… (${nc}/5 lần sai)`);
      }
      wrongTimer.current = setTimeout(() => setWrong(null), 450);
    }
  };

  return (
    <>
      <style>{`
        @keyframes c1Drift {
          from { transform: translate(-50%,-50%) translate(0,0); }
          to   { transform: translate(-50%,-50%) translate(4px,-5px); }
        }
      `}</style>
      <Stagebar stage={1} />
      <div className="sg-card">
        <div className="sg-challenge-header">
          <h2 className="sg-challenge-title">Tìm sao thật</h2>
          <p className="sg-challenge-desc">
            Có 6 ngôi sao đặc biệt ẩn trong bầu trời — chúng trông gần giống nhau, hãy quan sát kỹ!
          </p>
        </div>

        {/* Bộ đếm nằm NGOÀI sg-sky để không che sao */}
        <div style={{
          display:'flex', justifyContent:'space-between', alignItems:'center',
          width:'100%', padding:'2px 4px 6px',
          fontSize:'.8rem', color:'rgba(216,184,117,.8)', letterSpacing:'.04em',
        }}>
          <span>Đã tìm: <strong style={{color:'#e8cc96'}}>{found.size}/{C1_TOTAL}</strong></span>
          {wrongCnt > 0 && (
            <span style={{color:'rgba(240,160,160,.75)'}}>✗ {wrongCnt} lần sai</span>
          )}
        </div>

        <div className="sg-sky" aria-label="Bầu trời – chạm ngôi sao đặc biệt">
          {C1_ALL.map((pos, idx) => {
            const isTarget = C1_TARGET_IDXS.has(idx);
            const isFound  = found.has(idx);
            const isWrong  = wrong === idx;
            const type     = C1_TYPES[idx] || 0;
            const isDrift  = type === 2 && !isFound;

            const gradId  = isTarget
              ? (hint ? 'sg-c1-target' : 'sg-c1-decoy')
              : type === 1 ? 'sg-c1-fake' : 'sg-c1-decoy';
            const glowDur = isTarget ? '1.4s' : type === 1 ? '1.7s' : `${2.5+(idx%4)*0.3}s`;

            let cls = 'sg-star';
            if (!isTarget) cls += type === 1 ? ' sg-star--target' : ' sg-star--decoy';
            else           cls += ' sg-star--target';
            if (isFound)   cls += ' sg-star--fading';
            if (isWrong)   cls += ' sg-star--wrong';

            return (
              <button key={idx} className={cls}
                style={{
                  left:`${pos.x}%`,
                  top:`${pos.y}%`,
                  '--glow-dur': glowDur,
                  '--glow-del': `${idx*.12}s`,
                  // Drift: ghi đè transform nhưng vẫn giữ translate(-50%,-50%)
                  animation: isDrift
                    ? `c1Drift ${3.5+(idx%5)*0.4}s ${idx*0.25}s ease-in-out infinite alternate`
                    : undefined,
                  // Khi drift, transform base phải ở trong keyframe
                  transform: isDrift ? undefined : 'translate(-50%,-50%)',
                }}
                onClick={e => handleClick(idx, e)}
                disabled={isFound}
                aria-label={isFound ? 'Đã tìm thấy' : 'Ngôi sao'}
              >
                <span className="sg-star__glow" aria-hidden="true"/>
                <svg className="sg-star__svg" viewBox="0 0 48 48" style={{width:40,height:40,display:'block'}} aria-hidden="true">
                  <circle cx="24" cy="24" r="17" fill={`url(#${gradId})`} opacity=".2"/>
                  <polygon points={fiveStar(24,24,15,6.5)} fill={`url(#${gradId})`}/>
                  <circle cx="24" cy="24" r="3" fill="rgba(255,255,255,.85)"/>
                </svg>
              </button>
            );
          })}
        </div>

        <div className="sg-feedback" aria-live="polite">
          {msg && <p key={msg} className={`sg-feedback__text${wrong!==null?' sg-feedback__text--wrong':found.size>0?' sg-feedback__text--right':''}`}>{msg}</p>}
        </div>

        <div className="sg-inline-boy" aria-hidden="true">
          <BoyCharacter pose={found.size>0?'happy':wrongCnt>=3?'shy':'idle'} size={110}/>
        </div>
      </div>
    </>
  );
}

/* ══════════════════════════════════════════════════
   THỬ THÁCH 2 – Ghi nhớ chòm sao (nâng cấp)
   7 sao, hiển thị tuần tự từng sao (không phải tất cả cùng lúc),
   sau đó ẩn hết — người chơi tự nhớ
══════════════════════════════════════════════════ */

const C2_NODES = [
  {x:50,y:10}, {x:78,y:22}, {x:88,y:52},
  {x:68,y:78}, {x:32,y:78}, {x:12,y:52}, {x:22,y:22},
];
const C2_ORDER = [0, 3, 6, 2, 5, 1, 4]; // nhảy chéo, không theo vòng tròn

function Challenge2({ onDone, spawnParticles }) {
  // phase: 'animate' → hiện từng sao lần lượt
  //        'recall'  → tự nhớ chạm lại
  //        'done'
  const [subPhase,  setSubPhase]  = useState('animate');
  const [litIdx,    setLitIdx]    = useState(-1);   // sao đang sáng lên khi animate
  const [userSeq,   setUserSeq]   = useState([]);
  const [wrongFlash,setWrongFlash]= useState(null); // idx sao flash sai
  const [failures,  setFailures]  = useState(0);    // số lần sai sequence
  const [hintCount, setHintCount] = useState(0);    // số gợi ý đã dùng
  const [msg,       setMsg]       = useState('Quan sát thứ tự các ngôi sao sáng lên…');
  const wrongTimer = useRef(null);
  const doneTimer  = useRef(null);
  const seqTimers  = useRef([]);

  // Cleanup mọi timer khi rời màn
  useEffect(() => () => {
    clearTimeout(wrongTimer.current);
    clearTimeout(doneTimer.current);
    seqTimers.current.forEach(clearTimeout);
    seqTimers.current = [];
  }, []);

  // Animate tuần tự: mỗi sao sáng 700ms, nghỉ 200ms
  useEffect(() => {
    if (subPhase !== 'animate') return;
    const timers = seqTimers.current;
    const later = (fn, ms) => timers.push(setTimeout(fn, ms));
    let step = 0;
    const total = C2_ORDER.length;

    const next = () => {
      if (step < total) {
        setLitIdx(C2_ORDER[step]);
        step++;
        later(() => { setLitIdx(-1); later(next, 200); }, 700);
      } else {
        // Xong → chuyển recall
        later(() => {
          setSubPhase('recall');
          setMsg('Bây giờ hãy chạm lại theo đúng thứ tự!');
        }, 400);
      }
    };
    later(next, 500);
    return () => { timers.forEach(clearTimeout); timers.length = 0; };
  }, [subPhase]);

  // Phát lại animation (khi người chơi yêu cầu gợi ý)
  const replayAnimation = () => {
    setUserSeq([]);
    setLitIdx(-1);
    setSubPhase('animate');
    setMsg('Quan sát lại thứ tự…');
    setHintCount(h => h + 1);
  };

  const handleNodeClick = (nodeIdx, e) => {
    if (subPhase !== 'recall') return;
    const expected = C2_ORDER[userSeq.length];

    if (nodeIdx === expected) {
      const rect = e.currentTarget.getBoundingClientRect();
      spawnParticles(rect.left + rect.width/2, rect.top + rect.height/2, ['✨','💛']);
      const ns = [...userSeq, nodeIdx];
      setUserSeq(ns);
      if (ns.length === C2_ORDER.length) {
        setMsg('Trí nhớ tuyệt vời! ✨');
        setSubPhase('done');
        doneTimer.current = setTimeout(onDone, 900);
      } else {
        setMsg(`${ns.length}/${C2_ORDER.length} ✦ Tiếp tục!`);
      }
    } else {
      clearTimeout(wrongTimer.current);
      setWrongFlash(nodeIdx);
      const f = failures + 1;
      setFailures(f);
      setUserSeq([]); // reset chuỗi nhưng không hiện lại animation

      if (f >= 3 && hintCount === 0) {
        setMsg(`Sai rồi! Nhấn "Xem lại" để xem gợi ý. (Thất bại: ${f})`);
      } else {
        setMsg(`Chưa đúng! Thử lại từ đầu. (Thất bại: ${f})`);
      }
      wrongTimer.current = setTimeout(() => setWrongFlash(null), 450);
    }
  };

  const recalled = new Set(userSeq);

  return (
    <>
      <Stagebar stage={2}/>
      <div className="sg-card">
        <div className="sg-challenge-header">
          <h2 className="sg-challenge-title">Ghi nhớ chòm sao</h2>
          <p className="sg-challenge-desc">
            {subPhase === 'animate'
              ? 'Quan sát từng ngôi sao sáng lên theo thứ tự…'
              : 'Chạm lại theo đúng thứ tự đã thấy!'}
          </p>
        </div>

        <div className="sg-sky" aria-label="Chòm sao – ghi nhớ thứ tự">
          {C2_NODES.map((pos, idx) => {
            const isLit      = litIdx === idx;
            const isRecalled = recalled.has(idx);
            const isWrong    = wrongFlash === idx;
            let cls = 'sg-star sg-star--node';
            if (isRecalled) cls += ' sg-star--linked';
            else if (isLit) cls += ' sg-star--target';
            else            cls += ' sg-star--decoy';
            if (isWrong)    cls += ' sg-star--wrong';
            return (
              <button key={idx} className={cls}
                style={{
                  left:`${pos.x}%`, top:`${pos.y}%`,
                  '--glow-dur': isLit ? '0.5s' : '2.2s',
                  '--glow-del': '0s',
                  transform: `translate(-50%,-50%) scale(${isLit ? 1.35 : 1})`,
                  transition: 'transform 0.2s ease',
                }}
                onClick={e => handleNodeClick(idx, e)}
                aria-label={`Điểm sao ${idx+1}`}
              >
                <span className="sg-star__glow" aria-hidden="true"/>
                <StarIcon target={isLit||isRecalled} linked={isRecalled} size={36}/>
              </button>
            );
          })}
        </div>

        <div className="sg-feedback" aria-live="polite">
          {msg && <p key={msg} className={`sg-feedback__text${wrongFlash!==null?' sg-feedback__text--wrong':subPhase==='done'?' sg-feedback__text--right':''}`}>{msg}</p>}
        </div>

        {/* Nút xem lại (chỉ hiện khi recall + đủ điều kiện) */}
        {subPhase === 'recall' && failures >= 3 && (
          <button className="sg-btn sg-btn--ghost"
            style={{marginBottom:8,fontSize:'.85rem',padding:'9px 20px',minHeight:'40px'}}
            onClick={replayAnimation}>
            Xem lại thứ tự ↺
          </button>
        )}

        <div className="sg-inline-boy" aria-hidden="true">
          <BoyCharacter pose={subPhase==='done'?'happy':wrongFlash?'shy':'idle'} size={110}/>
        </div>
      </div>
    </>
  );
}

/* ══════════════════════════════════════════════════
   THỬ THÁCH 3 – Nối trái tim (nâng cấp)
   10 điểm nối + 4 điểm nhiễu, không hiển thị "điểm tiếp theo"
══════════════════════════════════════════════════ */

// 10 điểm hình tim theo thứ tự nối
const C3_HEART = [
  {x:50,y:16},  // 0 – đỉnh giữa
  {x:68,y:12},  // 1 – lên phải
  {x:84,y:24},  // 2 – cung phải trên
  {x:88,y:42},  // 3 – sườn phải
  {x:76,y:62},  // 4 – phải dưới
  {x:50,y:82},  // 5 – đáy tim
  {x:24,y:62},  // 6 – trái dưới
  {x:12,y:42},  // 7 – sườn trái
  {x:16,y:24},  // 8 – cung trái trên
  {x:32,y:12},  // 9 – lên trái
];
const C3_ORDER = [0,1,2,3,4,5,6,7,8,9];

// 4 điểm nhiễu: nằm gần nhưng không thuộc hình tim
const C3_DECOYS = [
  {x:50,y:48},  // D0 – giữa tim
  {x:38,y:35},  // D1 – trong tim trái
  {x:62,y:35},  // D2 – trong tim phải
  {x:50,y:65},  // D3 – gần đáy
];

function Challenge3({ onDone, spawnParticles }) {
  const [linked,   setLinked]   = useState([]);
  const [wrong,    setWrong]    = useState(false);
  const [decoyFlash,setDecoyFlash]=useState(null);
  const [mistakes, setMistakes] = useState(0);
  const [done,     setDone]     = useState(false);
  const [msg,      setMsg]      = useState('Hãy bắt đầu từ điểm có số 1 và nối theo thứ tự!');
  const wrongTimer = useRef(null);
  const doneTimer  = useRef(null);

  // Cleanup mọi timer khi rời màn
  useEffect(() => () => {
    clearTimeout(wrongTimer.current);
    clearTimeout(doneTimer.current);
  }, []);

  // Không hiển thị điểm tiếp theo → người chơi phải tự tìm
  // Chỉ sau 4+ sai mới highlight điểm kế tiếp
  const showNextHint = mistakes >= 4;
  const nextIdx = done ? -1 : C3_ORDER[linked.length];

  const handleHeartClick = (nodeIdx, e) => {
    if (done) return;
    const expected = C3_ORDER[linked.length];
    if (nodeIdx === expected) {
      const rect = e.currentTarget.getBoundingClientRect();
      spawnParticles(rect.left+rect.width/2, rect.top+rect.height/2, ['💗','✨','💛']);
      const nl = [...linked, nodeIdx];
      setLinked(nl);
      if (nl.length === C3_ORDER.length) {
        setMsg('Trái tim sáng lên rồi! 💗');
        setDone(true);
        doneTimer.current = setTimeout(onDone, 1200);
      } else {
        setMsg(`Nối được ${nl.length}/${C3_ORDER.length} điểm!`);
      }
    } else {
      clearTimeout(wrongTimer.current);
      setWrong(true);
      const m = mistakes + 1;
      setMistakes(m);
      const hint = m >= 4 ? ' Gợi ý: điểm sáng nhất là điểm tiếp theo!' : '';
      setMsg(`Chưa đúng thứ tự!${hint} Thử lại.`);
      // Không reset linked — chỉ cho thử lại từ điểm hiện tại
      wrongTimer.current = setTimeout(() => setWrong(false), 500);
    }
  };

  const handleDecoyClick = (di) => {
    if (done) return;
    clearTimeout(wrongTimer.current);
    setDecoyFlash(di);
    setMistakes(m => m + 1);
    setMsg('Đây không phải điểm cần nối! Thử lại nhé.');
    wrongTimer.current = setTimeout(() => setDecoyFlash(null), 450);
  };

  const linkedSet = new Set(linked);

  return (
    <>
      <Stagebar stage={3}/>
      <div className="sg-card">
        <div className="sg-challenge-header">
          <h2 className="sg-challenge-title">Nối những vì sao</h2>
          <p className="sg-challenge-desc">
            Nối 10 ngôi sao theo thứ tự — cẩn thận với các điểm nhiễu!
          </p>
        </div>

        <div className="sg-sky" aria-label="Nối sao thành hình trái tim">
          {/* Đường nối đã vẽ – viewBox 0..100 khớp hệ toạ độ % của các điểm */}
          <svg className="sg-lines-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            {linked.slice(0,-1).map((idx,i) => {
              const a = C3_HEART[idx], b = C3_HEART[linked[i+1]];
              return <line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y}
                className="sg-line" vectorEffect="non-scaling-stroke"/>;
            })}
            {done && (
              <polyline
                points={[...C3_HEART, C3_HEART[0]].map(n=>`${n.x},${n.y}`).join(' ')}
                className="sg-line sg-line--heart-draw"
                stroke="rgba(240,120,140,.85)" fill="none" vectorEffect="non-scaling-stroke"
              />
            )}
          </svg>

          {done && <div className="sg-heart-win" aria-hidden="true">💗</div>}

          {/* Điểm nhiễu */}
          {!done && C3_DECOYS.map((pos,di) => (
            <button key={`d${di}`}
              className={`sg-star sg-star--node sg-star--decoy${decoyFlash===di?' sg-star--wrong':''}`}
              style={{ left:`${pos.x}%`, top:`${pos.y}%`, '--glow-dur':'3s', '--glow-del':`${di*.3}s`, zIndex:9 }}
              onClick={() => handleDecoyClick(di)}
              aria-label="Ngôi sao">
              <span className="sg-star__glow" aria-hidden="true"/>
              <StarIcon size={32}/>
            </button>
          ))}

          {/* Điểm tim */}
          {C3_HEART.map((pos,idx) => {
            const isLinked = linkedSet.has(idx);
            const isNext   = idx === nextIdx;
            // Điểm bắt đầu luôn được đánh dấu số 1 khi chưa nối gì
            const isStart  = !done && linked.length === 0 && idx === C3_ORDER[0];
            // Chỉ highlight điểm kế tiếp khi đã sai đủ nhiều
            const showHigh = isNext && showNextHint;
            let cls = 'sg-star sg-star--node';
            if (isLinked)              cls += ' sg-star--linked';
            else if (showHigh||isStart) cls += ' sg-star--target';
            else                       cls += ' sg-star--decoy';
            return (
              <button key={idx} className={cls}
                style={{
                  left:`${pos.x}%`, top:`${pos.y}%`,
                  '--glow-dur': showHigh ? '1.1s' : (isLinked || isStart) ? '2s' : '2.8s',
                  '--glow-del': `${idx*.08}s`,
                  zIndex: isLinked ? 11 : showHigh ? 12 : 10,
                }}
                onClick={e => handleHeartClick(idx, e)}
                aria-label={`Điểm sao ${idx+1}`}>
                <span className="sg-star__glow" aria-hidden="true"/>
                <StarIcon target={showHigh||isStart} linked={isLinked} heart={!isLinked} size={36}/>
                {isStart && <span className="sg-star__seq" aria-hidden="true">1</span>}
              </button>
            );
          })}
        </div>

        {/* Nút reset đường nối (sau 5 sai) */}
        {!done && mistakes >= 5 && (
          <button className="sg-btn sg-btn--ghost"
            style={{marginBottom:8,fontSize:'.85rem',padding:'9px 20px',minHeight:'40px'}}
            onClick={() => { setLinked([]); setMistakes(0); setMsg('Nối lại từ đầu nhé!'); }}>
            Vẽ lại từ đầu ↺
          </button>
        )}

        <div className="sg-feedback" aria-live="polite">
          {msg && <p key={msg} className={`sg-feedback__text${(wrong||decoyFlash!==null)?' sg-feedback__text--wrong':done?' sg-feedback__text--right':''}`}>{msg}</p>}
        </div>

        <div className="sg-inline-boy" aria-hidden="true">
          <BoyCharacter pose={done?'happy':(wrong||decoyFlash!==null)?'shy':'idle'} size={110}/>
        </div>
      </div>
    </>
  );
}

/* ══════════════════════════════════════════════════
   MÀN INTRO
══════════════════════════════════════════════════ */
function Intro({ onStart }) {
  return (
    <div className="sg screen screen--enter">
      <NightSky showMoon moonX={.75} moonY={.15} starDensity="high" opacity={1} />
      <div className="sg-intro">
        <div className="sg-intro__icon" aria-hidden="true">🌙</div>
        <h1 className="sg-intro__title">Bí mật<br />dưới ánh trăng</h1>
        <p className="sg-intro__sub">3 thử thách nhỏ dưới bầu trời đêm đầy sao</p>

        <div className="sg-inline-boy" style={{marginBottom:6}} aria-hidden="true">
          <BoyCharacter pose="wave" size={150} />
        </div>

        <Bubble text="Nấm ơi! Cùng tớ khám phá bí mật dưới ánh trăng nhé! 🌟" />

        <button className="sg-btn" style={{marginTop:18}} onClick={onStart}
          aria-label="Bắt đầu chơi">
          Bắt đầu thôi! ✦
        </button>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════
   MÀN CHUYỂN TIẾP GIỮA THÁCH
══════════════════════════════════════════════════ */
const STAGE_INTROS = {
  1: { emoji:'🔍', title:'Thử thách 1', sub:'Nhặt ánh sao rơi',
       desc:'Tớ đã giấu một vài ánh sao ở đây. Nấm thử tìm giúp tớ nhé! Có 6 ngôi sao đặc biệt đang ẩn trong 22 ngôi sao kia.' },
  2: { emoji:'🧠', title:'Thử thách 2', sub:'Nhớ ánh sáng của cậu',
       desc:'Có những ánh sáng chỉ cần nhìn một lần cũng đủ để nhớ. Nấm thử ghi nhớ thứ tự 7 ngôi sao sáng lên nhé!' },
  3: { emoji:'💗', title:'Thử thách 3', sub:'Vẽ nhịp tim',
       desc:'Những vì sao này có thể tạo nên một hình dạng đặc biệt. Cậu thử nối chúng lại xem! Chú ý điểm bắt đầu có số 1.' },
};

function StageIntro({ stage, onReady }) {
  const info = STAGE_INTROS[stage];
  return (
    <div className="sg screen screen--enter">
      <NightSky showMoon moonX={.72} moonY={.14} starDensity="normal" opacity={.9} />
      <div className="sg-intro">
        <div className="sg-intro__icon" aria-hidden="true">{info.emoji}</div>
        <p style={{fontSize:'.8rem',letterSpacing:'.1em',color:'rgba(216,184,117,.65)',textTransform:'uppercase',marginBottom:4}}>
          {info.title}
        </p>
        <h2 className="sg-intro__title">{info.sub}</h2>
        <p className="sg-intro__sub">{info.desc}</p>

        <div className="sg-inline-boy" style={{marginBottom:6}} aria-hidden="true">
          <BoyCharacter pose="idle" size={130} />
        </div>

        <Stagebar stage={stage} />

        <button className="sg-btn" style={{marginTop:14}} onClick={onReady}>
          Sẵn sàng! →
        </button>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════
   MÀN NHẬN CHÌA KHÓA
══════════════════════════════════════════════════ */

/** SVG chìa khóa cổ tích – vàng ánh kim */
function KeySVG({ size = 120 }) {
  return (
    <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"
      style={{ width: size, height: size, display: 'block', filter: 'drop-shadow(0 0 12px rgba(216,184,117,.8))' }}
      aria-hidden="true"
    >
      {/* Vòng tròn đầu chìa khóa */}
      <circle cx="42" cy="38" r="22" fill="url(#kg-ring)" filter="url(#kg-glow)" />
      <circle cx="42" cy="38" r="14" fill="none" stroke="#fff8d0" strokeWidth="4.5" opacity=".9" />
      <circle cx="42" cy="38" r="6"  fill="#fff8d0" opacity=".7" />

      {/* Chi tiết trang trí vòng */}
      {[0,60,120,180,240,300].map((a,i) => {
        const r = 22, rad = a * Math.PI / 180;
        return <circle key={i} cx={42+r*Math.cos(rad)} cy={38+r*Math.sin(rad)} r="2.5" fill="#fff8d0" opacity=".5"/>;
      })}

      {/* Thân chìa khóa */}
      <rect x="38" y="58" width="10" height="46" rx="5" fill="url(#kg-body)" filter="url(#kg-glow)" />

      {/* Răng chìa khóa */}
      <rect x="48" y="72" width="12" height="7" rx="2.5" fill="url(#kg-body)" />
      <rect x="48" y="85" width="9"  height="7" rx="2.5" fill="url(#kg-body)" />
      <rect x="30" y="96" width="8"  height="8" rx="2.5" fill="url(#kg-body)" />

      {/* Bóng sáng */}
      <rect x="40" y="60" width="3.5" height="40" rx="1.75" fill="rgba(255,255,255,.35)" />
      <ellipse cx="38" cy="68" rx="2" ry="4" fill="rgba(255,255,255,.18)" />
    </svg>
  );
}

function KeyReward({ onUnlock }) {
  const [unlocking, setUnlocking] = useState(false);
  const [flash,     setFlash]     = useState(false);
  const flashTimer   = useRef(null);
  const unlockTimer = useRef(null);

  useEffect(() => () => {
    clearTimeout(flashTimer.current);
    clearTimeout(unlockTimer.current);
  }, []);

  const handleKeyClick = () => {
    if (unlocking) return;
    setUnlocking(true);
    setFlash(true);
    // Flash tắt sau 700ms, chuyển màn sau 900ms
    flashTimer.current   = setTimeout(() => setFlash(false), 700);
    unlockTimer.current = setTimeout(onUnlock, 950);
  };

  // Các tia lấp lánh xung quanh chìa khóa
  const sparkles = [
    { top:'-18px', left:'50%',  '--sd':'1.4s', '--ss':'0s'   },
    { top:'10px',  left:'-20px','--sd':'1.8s', '--ss':'.3s'  },
    { top:'10px',  right:'-20px','--sd':'1.6s','--ss':'.6s'  },
    { bottom:'0',  left:'-14px','--sd':'2s',   '--ss':'.9s'  },
    { bottom:'0',  right:'-14px','--sd':'1.5s','--ss':'.2s'  },
    { top:'-10px', left:'20%',  '--sd':'1.7s', '--ss':'.5s'  },
    { top:'-10px', right:'20%', '--sd':'1.9s', '--ss':'.8s'  },
  ];

  return (
    <div className="sg screen screen--enter">
      <NightSky showMoon moonX={.68} moonY={.14} starDensity="high" opacity={1} />

      {/* Flash mở khóa */}
      {flash && <div className="sg-unlock-flash" aria-hidden="true" />}

      {/* Đốm sáng nền */}
      <div className="sg-trail-bg" aria-hidden="true">
        {Array.from({length:10},(_,i)=>(
          <div key={i} style={{
            position:'absolute',
            left:`${12+(i*8.1)%80}%`, top:`${8+(i*13)%72}%`,
            width:2, height:2, borderRadius:'50%',
            background:`rgba(216,184,117,${.35+(i%3)*.15})`,
            boxShadow:`0 0 ${4+i%4}px rgba(216,184,117,.8)`,
            animation:`sgTrailDot ${1.3+(i%4)*.4}s ${i*.16}s ease-in-out infinite alternate`,
          }}/>
        ))}
      </div>

      <div className="sg-finish" style={{gap:0}}>
        {/* Sao trang trí */}
        <div className="sg-finish__stars-row" style={{marginBottom:10}} aria-hidden="true">
          {[0,1,2].map(i=>(
            <span key={i} className="sg-finish__star-icon"
              style={{'--d':`${1.8+i*.3}s`,'--delay':`${i*.2}s`}}>⭐</span>
          ))}
        </div>

        <h2 className="sg-finish__title" style={{marginBottom:6}}>
          Nấm đã tìm được<br />món quà cuối cùng!
        </h2>

        {/* Mascot */}
        <div className="sg-inline-boy" style={{marginBottom:4}} aria-hidden="true">
          <BoyCharacter pose="offer-letter" size={150} />
        </div>

        {/* Bubble */}
        <Bubble text="Nấm đã tìm được món quà cuối cùng rồi! Đây là chiếc chìa khóa đặc biệt mà Minh gửi cho cậu. Thử dùng nó để mở điều bí mật đang chờ cậu nhé! 🗝️" />

        {/* Chìa khóa nhấn được */}
        <div
          className={`sg-key-wrap${unlocking ? ' sg-key-wrap--unlocking' : ''}`}
          onClick={handleKeyClick}
          role="button"
          tabIndex={0}
          aria-label="Nhấn vào chìa khóa để mở bức thư"
          onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') handleKeyClick(); }}
          style={{marginTop:12}}
        >
          <div className="sg-key-halo" aria-hidden="true" />
          {sparkles.map((s, i) => (
            <div key={i} className="sg-key-sparkle" style={s} aria-hidden="true" />
          ))}
          <KeySVG size={110} />
        </div>

        <p className="sg-key-hint" aria-hidden="true">
          ✦ Chạm vào chìa khóa để mở ✦
        </p>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════
   MÀN FINISH
══════════════════════════════════════════════════ */
function Finish({ onNext }) {
  return (
    <div className="sg screen screen--enter">
      <NightSky showMoon moonX={.7} moonY={.15} starDensity="high" opacity={1} />

      {/* Đốm sáng trang trí */}
      <div className="sg-trail-bg" aria-hidden="true">
        {Array.from({length:12},(_,i)=>(
          <div key={i} style={{
            position:'absolute',
            left:`${10+(i*7.3)%85}%`, top:`${5+(i*11)%70}%`,
            width:2, height:2, borderRadius:'50%',
            background:`rgba(240,220,100,${.4+(i%4)*.14})`,
            boxShadow:`0 0 ${5+i%5}px rgba(240,220,100,.8)`,
            animation:`sgTrailDot ${1.4+(i%4)*.4}s ${i*.17}s ease-in-out infinite alternate`,
          }}/>
        ))}
      </div>

      <div className="sg-finish">
        <div className="sg-finish__stars-row" aria-hidden="true">
          {[0,1,2].map(i=>(
            <span key={i} className="sg-finish__star-icon"
              style={{'--d':`${1.8+i*.3}s`,'--delay':`${i*.2}s`}}>⭐</span>
          ))}
        </div>

        <h2 className="sg-finish__title">Nấm giỏi thật đấy!</h2>

        <div className="sg-inline-boy" style={{marginBottom:6}} aria-hidden="true">
          <BoyCharacter pose="happy" size={165} />
        </div>

        <Bubble text="Tớ nghĩ đã đến lúc gửi cậu một điều đặc biệt rồi. 💛" />

        <button className="sg-btn" style={{marginTop:20}} onClick={onNext}
          aria-label="Mở bức thư">
          Mở bức thư ✉
        </button>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════
   ROOT COMPONENT
══════════════════════════════════════════════════ */

/*
 * screen:
 *   'intro'          – màn chào
 *   'stage-intro-1'  – intro thách 1
 *   'play-1'         – chơi thách 1
 *   'stage-intro-2'  – intro thách 2
 *   'play-2'         – chơi thách 2
 *   'stage-intro-3'  – intro thách 3
 *   'play-3'         – chơi thách 3
 *   'key'            – nhận chìa khóa + mở khóa
 *   'finish'         – kết thúc → onNext()
 */
export default function StarGame({ onNext }) {
  const [screen, setScreen] = useState('intro');
  const [particles, spawnParticles] = useParticles();

  const go = s => setScreen(s);

  return (
    <>
      {/* Defs SVG dùng chung cho mọi màn – chỉ render MỘT lần */}
      <SgDefs />

      {/* Particles overlay mọi màn hình */}
      <Particles list={particles} />

      {screen === 'intro'         && <Intro onStart={() => go('stage-intro-1')} />}
      {screen === 'stage-intro-1' && <StageIntro stage={1} onReady={() => go('play-1')} />}
      {screen === 'stage-intro-2' && <StageIntro stage={2} onReady={() => go('play-2')} />}
      {screen === 'stage-intro-3' && <StageIntro stage={3} onReady={() => go('play-3')} />}
      {/* Màn chìa khóa: sau thách 3, trước finish */}
      {screen === 'key'           && <KeyReward onUnlock={() => go('finish')} />}
      {screen === 'finish'        && <Finish onNext={onNext} />}

      {screen === 'play-1' && (
        <div className="sg screen screen--enter">
          <NightSky showMoon moonX={.15} moonY={.12} starDensity="low" opacity={.8} />
          <Challenge1
            onDone={() => go('stage-intro-2')}
            spawnParticles={spawnParticles}
          />
        </div>
      )}

      {screen === 'play-2' && (
        <div className="sg screen screen--enter">
          <NightSky showMoon moonX={.82} moonY={.14} starDensity="low" opacity={.8} />
          <Challenge2
            onDone={() => go('stage-intro-3')}
            spawnParticles={spawnParticles}
          />
        </div>
      )}

      {screen === 'play-3' && (
        <div className="sg screen screen--enter">
          <NightSky showMoon moonX={.75} moonY={.13} starDensity="low" opacity={.8} />
          <Challenge3
            onDone={() => go('key')}
            spawnParticles={spawnParticles}
          />
        </div>
      )}
    </>
  );
}
