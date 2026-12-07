export type RobotCommandType =
  | "wave"
  | "cheer"
  | "spin"
  | "barrelRoll"
  | "breakApart";

export interface StageInteractionState {
  hoveredProjectSlug: string | null;
  hoveredProjectNormY: number | null;
  hoveredSkillName: string | null;
  robotBroken: boolean;
  robotCommand: { type: RobotCommandType; seq: number } | null;
  robotDrag: {
    yaw: number;
    pitch: number;
    offsetX: number;
    offsetY: number;
    isDragging: boolean;
  };
}

export const stageState: StageInteractionState = {
  hoveredProjectSlug: null,
  hoveredProjectNormY: null,
  hoveredSkillName: null,
  robotBroken: false,
  robotCommand: null,
  robotDrag: {
    yaw: 0,
    pitch: 0,
    offsetX: 0,
    offsetY: 0,
    isDragging: false,
  },
};

type StageListener = () => void;
const listeners = new Set<StageListener>();

function emit() {
  listeners.forEach((fn) => fn());
}

export function subscribeStageState(fn: StageListener): () => void {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function setHoveredProject(
  slug: string | null,
  normY: number | null = null,
): void {
  stageState.hoveredProjectSlug = slug;
  stageState.hoveredProjectNormY = normY;
  emit();
}

export function setHoveredSkill(name: string | null): void {
  if (stageState.hoveredSkillName === name) return;
  stageState.hoveredSkillName = name;
  emit();
}

let commandSeq = 0;

export function triggerRobotWave(): void {
  commandSeq += 1;
  stageState.robotCommand = { type: "wave", seq: commandSeq };
  emit();
}

export function triggerRobotCheer(): void {
  commandSeq += 1;
  stageState.robotCommand = { type: "cheer", seq: commandSeq };
  emit();
}

export function triggerRobotSpin(): void {
  commandSeq += 1;
  stageState.robotCommand = { type: "spin", seq: commandSeq };
  emit();
}

export function triggerRobotBarrelRoll(): void {
  commandSeq += 1;
  stageState.robotCommand = { type: "barrelRoll", seq: commandSeq };
  emit();
}

export function toggleRobotBreakApart(): void {
  stageState.robotBroken = !stageState.robotBroken;
  commandSeq += 1;
  stageState.robotCommand = { type: "breakApart", seq: commandSeq };
  emit();
}

export function setRobotDrag(
  yaw: number,
  pitch: number,
  offsetX: number,
  offsetY: number,
  isDragging: boolean,
): void {
  stageState.robotDrag = { yaw, pitch, offsetX, offsetY, isDragging };
  emit();
}

export function resetRobotDrag(): void {
  stageState.robotDrag = {
    yaw: 0,
    pitch: 0,
    offsetX: 0,
    offsetY: 0,
    isDragging: false,
  };
  emit();
}
