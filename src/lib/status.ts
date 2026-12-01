import type { StepStatus } from "@/types";

export const statusLabel: Record<StepStatus, string> = {
  done: "Done",
  running: "In progress",
  waiting: "Waiting for approval",
  queued: "Queued",
  blocked: "Stopped",
};
