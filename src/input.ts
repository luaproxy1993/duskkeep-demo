import type { Controls } from "./types";

export function emptyControls(): Controls {
  return {
    moveX: 0,
    moveZ: 0,
    space: false,
    buildButton: false,
    confirmBuild: false,
    undoBuild: false,
    nightButton: false,
    choiceHold: -1,
    choicePick: -1,
    skill: false,
    rally: false,
    group: 0,
    swapMelee: false,
    swapRanged: false,
    bank: false,
  };
}

export class InputController {
  stickX = 0;
  stickY = 0;
  space = false;
  buildButton = false;
  confirmBuild = false;
  undoBuild = false;
  nightButton = false;
  choiceHold = -1;
  choicePick = -1;
  skill = false;
  rally = false;
  group: 0 | 1 | 2 | 3 | 4 = 0;
  swapMelee = false;
  swapRanged = false;
  bank = false;
  /** When true, digit keys arm build cards instead of commanding troops. */
  choiceMode = false;
  private keys = new Set<string>();
  private stickPointer = -1;
  private stickOrigin = { x: 0, y: 0 };

  attach(): void {
    window.addEventListener("keydown", (event) => {
      if (event.repeat) return;
      this.keys.add(event.code);
      if (this.choiceMode) {
        const digit = ["Digit1", "Digit2", "Digit3", "Digit4", "Digit5"].indexOf(event.code);
        if (digit >= 0) this.choicePick = digit;
      }
      if (event.code === "ShiftLeft" || event.code === "ShiftRight" || event.code === "KeyQ") this.skill = true;
      if (event.code === "KeyR") this.rally = true;
      if (event.code === "KeyZ") this.swapMelee = true;
      if (event.code === "KeyX") this.swapRanged = true;
      if (event.code === "KeyB") this.bank = true;
      if (event.code === "Space" && document.body.dataset.mode === "play") this.confirmBuild = true;
      if (!this.choiceMode) {
        if (event.code === "Digit1") this.group = 1;
        if (event.code === "Digit2") this.group = 2;
        if (event.code === "Digit3") this.group = 3;
        if (event.code === "Digit4") this.group = 4;
      }
      if (["Space", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(event.code)) event.preventDefault();
    });
    window.addEventListener("keyup", (event) => {
      this.keys.delete(event.code);
    });
    window.addEventListener("blur", () => {
      this.keys.clear();
      this.stickX = 0;
      this.stickY = 0;
      this.stickPointer = -1;
    });
  }

  bindStick(el: HTMLElement): void {
    const knob = () => el.querySelector(".knob") as HTMLElement | null;
    const max = 46;
    const move = (event: PointerEvent) => {
      if (event.pointerId !== this.stickPointer) return;
      event.preventDefault();
      const dx = event.clientX - this.stickOrigin.x;
      const dy = event.clientY - this.stickOrigin.y;
      const len = Math.hypot(dx, dy);
      if (len < 3) {
        this.stickX = 0;
        this.stickY = 0;
        const node = knob();
        if (node) node.style.transform = "translate(0px, 0px)";
        return;
      }
      const clamped = Math.min(max, len);
      // Screen-space input: stickX > 0 is screen RIGHT, stickY > 0 is screen UP (-dy)
      this.stickX = (dx / len) * (clamped / max);
      this.stickY = -(dy / len) * (clamped / max);
      const node = knob();
      if (node) node.style.transform = `translate(${(dx / len) * clamped}px, ${(dy / len) * clamped}px)`;
    };
    el.addEventListener("pointerdown", (event) => {
      event.preventDefault();
      this.stickPointer = event.pointerId;
      this.stickOrigin = { x: event.clientX, y: event.clientY };
      el.classList.add("active");
      try { el.setPointerCapture(event.pointerId); } catch {}
      move(event);
    });
    el.addEventListener("pointermove", move);
    const end = (event: PointerEvent) => {
      if (event.pointerId !== this.stickPointer) return;
      this.stickPointer = -1;
      this.stickX = 0;
      this.stickY = 0;
      el.classList.remove("active");
      const node = knob();
      if (node) node.style.transform = "translate(0px, 0px)";
    };
    el.addEventListener("pointerup", end);
    el.addEventListener("pointercancel", end);
  }

  pickChoice(index: number): void {
    this.choicePick = index;
  }

  pressConfirm(): void {
    this.confirmBuild = true;
  }

  pressUndo(): void {
    this.undoBuild = true;
  }

  /** Drop build/undo taps that arrived while the sim was not stepping. */
  dropLatches(): void {
    this.confirmBuild = false;
    this.undoBuild = false;
  }

  snapshot(): Controls {
    let sx = this.stickX;
    let sy = this.stickY;
    if (this.keys.has("KeyW") || this.keys.has("ArrowUp")) sy += 1;
    if (this.keys.has("KeyS") || this.keys.has("ArrowDown")) sy -= 1;
    if (this.keys.has("KeyD") || this.keys.has("ArrowRight")) sx += 1;
    if (this.keys.has("KeyA") || this.keys.has("ArrowLeft")) sx -= 1;
    const len = Math.hypot(sx, sy);
    if (len > 1) {
      sx /= len;
      sy /= len;
    }
    let choice = this.choiceHold;
    if (this.choiceMode) {
      const digit = ["Digit1", "Digit2", "Digit3", "Digit4", "Digit5"].findIndex((code) => this.keys.has(code));
      if (digit >= 0) choice = digit;
    }
    const confirmBuild = this.confirmBuild;
    const undoBuild = this.undoBuild;
    this.confirmBuild = false;
    this.undoBuild = false;
    return {
      moveX: sx,
      moveZ: sy,
      space: this.keys.has("Space") || this.keys.has("Enter"),
      buildButton: this.buildButton,
      confirmBuild,
      undoBuild,
      nightButton: this.nightButton,
      choiceHold: choice,
      choicePick: this.choicePick,
      skill: this.skill,
      rally: this.rally,
      group: this.group,
      swapMelee: this.swapMelee,
      swapRanged: this.swapRanged,
      bank: this.bank,
    };
  }

  endFrame(): void {
    this.choicePick = -1;
    this.skill = false;
    this.rally = false;
    this.group = 0;
    this.swapMelee = false;
    this.swapRanged = false;
    this.bank = false;
  }
}
