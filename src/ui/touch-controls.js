/**
 * 行動裝置／平板觸控操作面板：左下虛擬搖桿（移動＆自動收合對話）＋ 右下「互動 / 跳躍 / 加速」按鈕
 */
import { state } from '../core/state.js';
import { mapClientOffsetFromRectCenter } from '../core/fullscreen.js';
import { blurActiveElement } from '../core/input.js';

export function createTouchControls(parentEl, { onInteract, onCloseDialog } = {}) {
  const wrap = document.createElement('div');
  wrap.className = 'touch-controls';
  wrap.id = 'touch-controls';

  // 左下角虛擬搖桿
  const joyBase = document.createElement('div');
  joyBase.className = 'touch-joystick-base';
  joyBase.id = 'touch-joystick';
  for (const [dir, glyph] of [
    ['up', '▲'],
    ['down', '▼'],
    ['left', '◀'],
    ['right', '▶'],
  ]) {
    const hint = document.createElement('span');
    hint.className = `touch-joy-dir ${dir}`;
    hint.setAttribute('aria-hidden', 'true');
    hint.textContent = glyph;
    joyBase.appendChild(hint);
  }
  const joyKnob = document.createElement('div');
  joyKnob.className = 'touch-joystick-knob';
  joyBase.appendChild(joyKnob);

  // 右下角動作按鈕群（加速、跳躍、互動）
  const actions = document.createElement('div');
  actions.className = 'touch-actions';

  const sprintBtn = document.createElement('button');
  sprintBtn.className = 'touch-action-btn touch-btn-sprint';
  sprintBtn.id = 'touch-btn-sprint';
  sprintBtn.type = 'button';
  sprintBtn.tabIndex = -1;
  sprintBtn.textContent = '加速';

  const jumpBtn = document.createElement('button');
  jumpBtn.className = 'touch-action-btn touch-btn-jump';
  jumpBtn.id = 'touch-btn-jump';
  jumpBtn.type = 'button';
  jumpBtn.tabIndex = -1;
  jumpBtn.textContent = '跳躍';

  const interactBtn = document.createElement('button');
  interactBtn.className = 'touch-action-btn touch-btn-interact';
  interactBtn.id = 'touch-btn-interact';
  interactBtn.type = 'button';
  interactBtn.tabIndex = -1;
  interactBtn.textContent = '互動';

  actions.append(sprintBtn, jumpBtn, interactBtn);
  wrap.append(joyBase, actions);
  parentEl.appendChild(wrap);

  let joyPointerId = null;

  function resetJoystick() {
    joyPointerId = null;
    state.input.joyX = 0;
    state.input.joyY = 0;
    joyKnob.style.transform = 'translate(-50%, -50%)';
    joyBase.classList.remove('active');
  }

  function updateJoystickFromClient(clientX, clientY) {
    const rect = joyBase.getBoundingClientRect();
    const maxRadius = Math.max(38, Math.round(Math.min(rect.width, rect.height) * 0.36));
    let { dx, dy } = mapClientOffsetFromRectCenter(clientX, clientY, rect);
    const dist = Math.hypot(dx, dy);
    if (dist > maxRadius) {
      dx = (dx / dist) * maxRadius;
      dy = (dy / dist) * maxRadius;
    }
    joyKnob.style.transform = `translate(calc(-50% + ${dx.toFixed(1)}px), calc(-50% + ${dy.toFixed(1)}px))`;
    const nx = dx / maxRadius;
    const ny = -dy / maxRadius;
    state.input.joyX = Math.abs(nx) < 0.08 ? 0 : nx;
    state.input.joyY = Math.abs(ny) < 0.08 ? 0 : ny;

    if ((state.input.joyX !== 0 || state.input.joyY !== 0) && state.dialog) {
      onCloseDialog?.();
    }
    if (state.input.joyX !== 0 || state.input.joyY !== 0) {
      state.camera.override = null;
    }
  }

  wrap.addEventListener('contextmenu', (e) => e.preventDefault());

  joyBase.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    e.stopPropagation();
    blurActiveElement();
    joyPointerId = e.pointerId;
    joyBase.classList.add('active');
    joyBase.setPointerCapture?.(e.pointerId);
    updateJoystickFromClient(e.clientX, e.clientY);
  });

  joyBase.addEventListener('pointermove', (e) => {
    if (e.pointerId !== joyPointerId) return;
    e.preventDefault();
    e.stopPropagation();
    updateJoystickFromClient(e.clientX, e.clientY);
  });

  const endJoy = (e) => {
    if (e.pointerId !== joyPointerId) return;
    e.stopPropagation();
    resetJoystick();
  };
  joyBase.addEventListener('pointerup', endJoy);
  joyBase.addEventListener('pointercancel', endJoy);

  sprintBtn.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    e.stopPropagation();
    blurActiveElement();
    state.input.touchSprint = !state.input.touchSprint;
    sprintBtn.classList.toggle('active', state.input.touchSprint);
  });

  jumpBtn.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    e.stopPropagation();
    blurActiveElement();
    state.input.touchJump = true;
  });

  interactBtn.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    e.stopPropagation();
    blurActiveElement();
    onInteract?.();
  });

  return {
    update() {
      const active = Boolean(state.input?.mobileMode && state.gameStarted && !state.celebrating);
      wrap.style.display = active ? 'flex' : 'none';
      if (typeof document !== 'undefined') {
        document.body.classList.toggle('mobile-mode', active);
      }
      if (!active) {
        if (state.input.joyX !== 0 || state.input.joyY !== 0) resetJoystick();
        return;
      }

      sprintBtn.classList.toggle('active', Boolean(state.input.touchSprint));
      const hasInteract = Boolean(state.activeInteraction || state.dialog);
      interactBtn.classList.toggle('ready', hasInteract);
      if (state.dialog) {
        interactBtn.textContent = '關閉';
      } else if (state.activeInteraction?.label) {
        const short =
          state.activeInteraction.label.length > 5
            ? state.activeInteraction.label.slice(0, 5)
            : state.activeInteraction.label;
        interactBtn.textContent = short;
      } else {
        interactBtn.textContent = '互動';
      }
    },
  };
}
