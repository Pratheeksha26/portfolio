export type RobotSide = "left" | "right" | "center";
export type RobotPose = "lookCursor" | "tilt" | "inspect" | "cruise" | "orbit" | "wave";

export interface RobotBeat {
  slideIndex: number;
  side: RobotSide;
  scaleMultiplier: number;
  pose: RobotPose;
  /** Target vertical offset in normalized viewport units (-0.5..0.5) */
  viewportYOffset: number;
  bubble?: string;
}

export const ROBOT_BEATS: RobotBeat[] = [
  {
    slideIndex: 0,
    side: "right",
    scaleMultiplier: 1.08,
    pose: "lookCursor",
    viewportYOffset: 0.0,
  },
  {
    slideIndex: 1,
    side: "left",
    scaleMultiplier: 0.88,
    pose: "tilt",
    viewportYOffset: 0.08,
  },
  {
    slideIndex: 2,
    side: "right",
    scaleMultiplier: 0.82,
    pose: "inspect",
    viewportYOffset: 0.04,
  },
  {
    slideIndex: 3,
    side: "right",
    scaleMultiplier: 0.86,
    pose: "cruise",
    viewportYOffset: 0.0,
  },
  {
    slideIndex: 4,
    side: "right",
    scaleMultiplier: 0.84,
    pose: "orbit",
    viewportYOffset: 0.05,
  },
  {
    slideIndex: 5,
    side: "right",
    scaleMultiplier: 0.86,
    pose: "cruise",
    viewportYOffset: -0.04,
  },
  {
    slideIndex: 6,
    side: "left",
    scaleMultiplier: 0.88,
    pose: "tilt",
    viewportYOffset: 0.06,
  },
  {
    slideIndex: 7,
    side: "right",
    scaleMultiplier: 0.86,
    pose: "cruise",
    viewportYOffset: -0.04,
  },
  {
    slideIndex: 8,
    side: "right",
    scaleMultiplier: 0.92,
    pose: "wave",
    viewportYOffset: -0.1,
  },
];
