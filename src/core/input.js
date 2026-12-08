/**
 * 鍵盤、滑鼠與行動裝置觸控輸入：
 * 支援 WASD/方向鍵、虛擬搖桿、單指滑動旋轉鏡頭（可仰望天空）、雙指捏合縮放與對話鍵盤/觸控互動
 */
import { state } from './state.js';
import { detectMobileDevice, getDeviceProfile, mapClientDeltaToStage } from './fullscreen.js';

export { detectMobileDevice, getDeviceProfile };

export const keys = new Set();

const MOVE_CODES = new Set([
  'ArrowUp',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'KeyW',
  'KeyA',
  'KeyS',
  'KeyD',
  'Space',
]);

const DIR_CODES = new Set([
  'ArrowUp',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'KeyW',
  'KeyA',
  'KeyS',
  'KeyD',
]);

export function blurActiveElement() {
  if (typeof document === 'undefined') return;
  const el = document.activeElement;
  if (el && el !== document.body && typeof el.blur === 'function') {
    el.blur();
  }
}

export function syncDeviceInputMode() {
  const isTouch = detectMobileDevice();
  state.input.isTouchDevice = isTouch;
  state.input.mobileMode = isTouch;
  return isTouch;
}

export function initInput(
  domElement,
  { onToggleGrid, onResetCamera, onCapture, onInteract, onEscape, onSelectChoice } = {}
) {
  syncDeviceInputMode();

  const onKeyDown = (e) => {
    if (!state.gameStarted || state.celebrating) return;
    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (document.querySelector('.qe-overlay, .csv-importer-overlay')) return;

    if (e.code === 'ShiftLeft' || e.code === 'ShiftRight') {
      keys.add(e.code);
    }

    if (MOVE_CODES.has(e.code)) {
      e.preventDefault();
      // 按下方向鍵時若對話開啟中，直接結束對話並立刻恢復移動
      if (DIR_CODES.has(e.code) && state.dialog && onEscape) {
        onEscape();
      }
      keys.add(e.code);
      // 一開始移動就切回跟隨主角鏡頭（對話開啟中不切）
      if (e.code !== 'Space' && !state.dialog) {
        state.camera.override = null;
      }
    }

    if (e.repeat) return;
    if (state.dialog?.choices?.length > 0 && onSelectChoice) {
      const m = e.code.match(/^Digit([1-9])$/);
      if (m) {
        const idx = Number(m[1]) - 1;
        if (idx < state.dialog.choices.length) {
          e.preventDefault();
          onSelectChoice(idx);
          return;
        }
      }
    }
    if (e.code === 'KeyE' && onInteract) onInteract();
    if (e.code === 'Escape' && onEscape) onEscape();
    if (e.code === 'KeyG' && onToggleGrid) onToggleGrid();
    if (e.code === 'KeyR' && onResetCamera) onResetCamera();
    if (e.code === 'KeyP' && onCapture) onCapture();
  };

  const onKeyUp = (e) => {
    keys.delete(e.code);
  };

  const onBlur = () => {
    keys.clear();
    state.input.joyX = 0;
    state.input.joyY = 0;
    state.input.touchSprint = false;
    state.input.touchJump = false;
  };

  // 支援滑鼠拖曳、單指滑動旋轉鏡頭，以及雙指捏合縮放（僅作用於渲染畫布本身）
  const activePointers = new Map(); // pointerId -> { x, y }
  let lastPinchDist = null;

  function getPinchDist() {
    const pts = [...activePointers.values()];
    if (pts.length < 2) return null;
    return Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
  }

  const onPointerDown = (e) => {
    if (!state.gameStarted) return;
    if (e.target !== domElement) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if (e.pointerType === 'touch') {
      blurActiveElement();
    }
    activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    lastPinchDist = getPinchDist();
  };

  const onPointerMove = (e) => {
    if (!state.gameStarted) return;
    if (!activePointers.has(e.pointerId)) return;
    const prev = activePointers.get(e.pointerId);
    const rawDx = e.clientX - prev.x;
    const rawDy = e.clientY - prev.y;
    activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (activePointers.size >= 2) {
      const pinchDist = getPinchDist();
      if (pinchDist != null && lastPinchDist != null) {
        const delta = lastPinchDist - pinchDist;
        state.camera.override = null;
        const minDist = state.currentRoom === 'world' ? 6 : 2.6;
        const maxDist = state.currentRoom === 'world' ? 36 : 7.2;
        state.camera.distance = Math.max(
          minDist,
          Math.min(maxDist, state.camera.distance + delta * 0.05)
        );
      }
      lastPinchDist = pinchDist;
      return;
    }

    lastPinchDist = null;
    const { dx, dy } = mapClientDeltaToStage(rawDx, rawDy);
    state.camera.override = null;
    state.camera.yaw -= dx * 0.0065;
    const minPitch = state.currentRoom === 'world' ? -0.82 : -0.22;
    const maxPitch = state.currentRoom === 'world' ? 1.38 : 0.65;
    state.camera.pitch = Math.max(minPitch, Math.min(maxPitch, state.camera.pitch + dy * 0.0055));
  };

  const onPointerUpOrCancel = (e) => {
    activePointers.delete(e.pointerId);
    lastPinchDist = getPinchDist();
  };

  const onWheel = (e) => {
    if (!state.gameStarted) return;
    e.preventDefault();
    state.camera.override = null;
    const minDist = state.currentRoom === 'world' ? 6 : 2.6;
    const maxDist = state.currentRoom === 'world' ? 36 : 7.2;
    state.camera.distance = Math.max(
      minDist,
      Math.min(maxDist, state.camera.distance + e.deltaY * 0.01)
    );
  };

  const onPreventDefault = (e) => e.preventDefault();

  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);
  window.addEventListener('blur', onBlur);
  domElement.addEventListener('pointerdown', onPointerDown);
  domElement.addEventListener('contextmenu', onPreventDefault);
  domElement.addEventListener('selectstart', onPreventDefault);
  window.addEventListener('pointermove', onPointerMove);
  window.addEventListener('pointerup', onPointerUpOrCancel);
  window.addEventListener('pointercancel', onPointerUpOrCancel);
  domElement.addEventListener('wheel', onWheel, { passive: false });

  return () => {
    window.removeEventListener('keydown', onKeyDown);
    window.removeEventListener('keyup', onKeyUp);
    window.removeEventListener('blur', onBlur);
    domElement.removeEventListener('pointerdown', onPointerDown);
    domElement.removeEventListener('contextmenu', onPreventDefault);
    domElement.removeEventListener('selectstart', onPreventDefault);
    window.removeEventListener('pointermove', onPointerMove);
    window.removeEventListener('pointerup', onPointerUpOrCancel);
    window.removeEventListener('pointercancel', onPointerUpOrCancel);
    domElement.removeEventListener('wheel', onWheel);
  };
}
