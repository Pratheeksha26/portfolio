export type RobotCommandType = "wave" | "barrelRoll";

export interface StageInteractionState {
  hoveredProjectSlug: string | null;
  hoveredProjectNormY: number | null;
  hoveredSkillName: string | null;
  robotCommand: { type: RobotCommandType; seq: number } | null;
}

export const stageState: StageInteractionState = {
  hoveredProjectSlug: null,
  hoveredProjectNormY: null,
  hoveredSkillName: null,
  robotCommand: null,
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
  normY: number | null = null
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

export function triggerRobotBarrelRoll(): void {
  commandSeq += 1;
  stageState.robotCommand = { type: "barrelRoll", seq: commandSeq };
  emit();
}
