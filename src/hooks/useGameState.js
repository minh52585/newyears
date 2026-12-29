/**
 * useGameState – quản lý trạng thái "đã chơi" cho trò chơi Bí mật dưới ánh trăng.
 *
 * localStorage key: 'bmat_completed'
 * Chế độ TEST:      URL có ?testGame=1 → không đọc/ghi localStorage thật,
 *                   luôn coi như chưa chơi và không lưu kết quả.
 */

import { useState, useCallback } from 'react';

const STORAGE_KEY = 'bmat_completed';

function isTestMode() {
  try {
    return new URLSearchParams(window.location.search).get('testGame') === '1';
  } catch {
    return false;
  }
}

function readStorage() {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'true';
  } catch {
    return false;             // localStorage không khả dụng (private mode, v.v.)
  }
}

function writeStorage(value) {
  try {
    if (value) localStorage.setItem(STORAGE_KEY, 'true');
    else       localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
}

export default function useGameState() {
  const testMode = isTestMode();

  // Lần đầu mount: đọc trạng thái thật (TEST mode coi như chưa chơi)
  const [completed, setCompleted] = useState(() => testMode ? false : readStorage());

  /** Gọi sau khi người chơi hoàn thành trò chơi */
  const markCompleted = useCallback(() => {
    if (!testMode) writeStorage(true);
    setCompleted(true);
  }, [testMode]);

  /** Gọi khi người chơi chọn "chơi lại" — xóa localStorage để reload cũng về đầu */
  const resetForReplay = useCallback(() => {
    if (!testMode) writeStorage(false); // xóa khỏi localStorage
    setCompleted(false);
  }, [testMode]);

  return { completed, testMode, markCompleted, resetForReplay };
}
