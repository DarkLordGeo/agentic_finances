import type { RunPhase, RunState } from "@/hooks/useAgentRun";
import type { Scenario, StepStatus } from "@/types";

const beforeExecution: readonly RunPhase[] = ["idle", "received", "interpreting", "planning"];

/** Derive each plan task's status from the run state. Pure, so it is shared by the hero and the demo. */
export function taskStatuses(scenario: Scenario, { phase, toolsDone }: RunState): Record<string, StepStatus> {
  const result: Record<string, StepStatus> = {};
  const lastIndex = scenario.plan.length - 1;
  scenario.plan.forEach((task, index) => {
    const toolIdx = scenario.toolCalls.map((t, i) => (t.task === task.id ? i : -1)).filter((i) => i >= 0);

    if (index === lastIndex && toolIdx.length === 0) {
      result[task.id] =
        phase === "awaiting-approval" ? "waiting" : phase === "verifying" || phase === "complete" ? "done" : phase === "declined" ? "blocked" : "queued";
      return;
    }
    if (toolIdx.length === 0) {
      result[task.id] = phase === "interpreting" || phase === "planning" ? "running" : beforeExecution.includes(phase) ? "queued" : "done";
      return;
    }
    if (beforeExecution.includes(phase)) {
      result[task.id] = "queued";
      return;
    }
    const lastTool = Math.max(...toolIdx);
    const firstTool = Math.min(...toolIdx);
    if (phase !== "executing" || toolsDone > lastTool) result[task.id] = "done";
    else if (toolsDone >= firstTool) result[task.id] = "running";
    else result[task.id] = "queued";
  });
  return result;
}

export function toolStatus(index: number, { phase, toolsDone }: RunState): StepStatus {
  if (beforeExecution.includes(phase)) return "queued";
  if (phase !== "executing" || index < toolsDone) return "done";
  return index === toolsDone ? "running" : "queued";
}

export const phaseLabel: Record<RunPhase, string> = {
  idle: "Ready",
  received: "Request received",
  interpreting: "Understanding the request",
  planning: "Planning tasks",
  executing: "Running tools",
  "awaiting-approval": "Waiting for your approval",
  verifying: "Verifying results",
  complete: "Complete",
  declined: "Stopped: declined",
};
