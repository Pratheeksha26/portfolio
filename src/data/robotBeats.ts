export type RobotSide = "left" | "right" | "center";
export type RobotPose = "lookCursor" | "tilt" | "inspect" | "cruise" | "orbit" | "wave";

export interface RobotBeat {
  anchorId: string;
  side: RobotSide;
  scaleMultiplier: number;
  pose: RobotPose;
  /** Target vertical offset in normalized viewport units (-0.5..0.5) */
  viewportYOffset: number;
  bubble?: string;
}

export const ROBOT_BEATS: RobotBeat[] = [
  {
    anchorId: "hero",
    side: "right",
    scaleMultiplier: 1.08,
    pose: "lookCursor",
    viewportYOffset: 0.0,
  },
  {
    anchorId: "about",
    side: "left",
    scaleMultiplier: 0.88,
    pose: "tilt",
    viewportYOffset: 0.08,
  },
  {
    anchorId: "projects",
    side: "right",
    scaleMultiplier: 0.82,
    pose: "inspect",
    viewportYOffset: 0.04,
  },
  {
    anchorId: "experience",
    side: "right",
    scaleMultiplier: 0.86,
    pose: "cruise",
    viewportYOffset: 0.0,
  },
  {
    anchorId: "skills",
    side: "right",
    scaleMultiplier: 0.84,
    pose: "orbit",
    viewportYOffset: 0.05,
  },
  {
    anchorId: "education",
    side: "right",
    scaleMultiplier: 0.86,
    pose: "cruise",
    viewportYOffset: -0.04,
  },
  {
    anchorId: "hackathons",
    side: "left",
    scaleMultiplier: 0.88,
    pose: "tilt",
    viewportYOffset: 0.06,
  },
  {
    anchorId: "certificates",
    side: "right",
    scaleMultiplier: 0.86,
    pose: "cruise",
    viewportYOffset: -0.04,
  },
  {
    anchorId: "contact",
    side: "right",
    scaleMultiplier: 0.92,
    pose: "wave",
    viewportYOffset: -0.1,
  },
];
