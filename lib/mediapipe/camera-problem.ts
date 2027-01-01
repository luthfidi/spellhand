export type CameraProblem = "denied" | "missing" | "busy" | "unsupported" | "failed";

const BY_NAME: Record<string, CameraProblem> = {
  NotAllowedError: "denied",
  SecurityError: "denied",
  NotFoundError: "missing",
  OverconstrainedError: "missing",
  NotReadableError: "busy",
  AbortError: "busy",
  NotSupportedError: "unsupported",
};

/** Anything that is not the camera's fault is the model failing to load or run. */
export const cameraProblem = (error: unknown): CameraProblem =>
  (error instanceof Error && BY_NAME[error.name]) || "failed";
