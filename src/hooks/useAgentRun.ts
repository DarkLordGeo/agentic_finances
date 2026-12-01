import { useCallback, useEffect, useReducer } from "react";
import type { Scenario } from "@/types";

/**
 * Deterministic, client-only simulation of one agent run.
 * No network calls are made; timings are fixed per scenario.
 */
export type RunPhase =
  | "idle"
  | "received"
  | "interpreting"
  | "planning"
  | "executing"
  | "awaiting-approval"
  | "verifying"
  | "complete"
  | "declined";

export interface RunState {
  phase: RunPhase;
  /** Number of tool calls that have finished. */
  toolsDone: number;
}

type Action = { type: "start" } | { type: "advance"; toolCount: number } | { type: "approve" } | { type: "decline" } | { type: "reset" };

const initial: RunState = { phase: "idle", toolsDone: 0 };

function reducer(state: RunState, action: Action): RunState {
  switch (action.type) {
    case "start":
      return { phase: "received", toolsDone: 0 };
    case "reset":
      return initial;
    case "approve":
      return state.phase === "awaiting-approval" ? { ...state, phase: "verifying" } : state;
    case "decline":
      return state.phase === "awaiting-approval" ? { ...state, phase: "declined" } : state;
    case "advance":
      switch (state.phase) {
        case "received":
          return { ...state, phase: "interpreting" };
        case "interpreting":
          return { ...state, phase: "planning" };
        case "planning":
          return { ...state, phase: "executing" };
        case "executing":
          return state.toolsDone + 1 >= action.toolCount
            ? { phase: "awaiting-approval", toolsDone: action.toolCount }
            : { ...state, toolsDone: state.toolsDone + 1 };
        case "verifying":
          return { ...state, phase: "complete" };
        default:
          return state;
      }
  }
}

const phaseDelay: Partial<Record<RunPhase, number>> = {
  received: 700,
  interpreting: 1300,
  planning: 1300,
  verifying: 1400,
};

export const phaseOrder: readonly RunPhase[] = [
  "received",
  "interpreting",
  "planning",
  "executing",
  "awaiting-approval",
  "verifying",
  "complete",
];

export function phaseReached(current: RunPhase, target: RunPhase) {
  if (current === "idle") return false;
  if (current === "declined") return phaseOrder.indexOf(target) <= phaseOrder.indexOf("awaiting-approval");
  return phaseOrder.indexOf(current) >= phaseOrder.indexOf(target);
}

interface Options {
  /** Multiplier for all delays. 0 runs the simulation instantly (reduced motion). */
  speed?: number;
  autoStart?: boolean;
}

export function useAgentRun(scenario: Scenario, { speed = 1, autoStart = false }: Options = {}) {
  const [state, dispatch] = useReducer(reducer, autoStart ? { phase: "received", toolsDone: 0 } : initial);
  const toolCount = scenario.toolCalls.length;

  useEffect(() => {
    const { phase, toolsDone } = state;
    let delay: number | undefined;
    if (phase === "executing") delay = scenario.toolCalls[toolsDone]?.durationMs;
    else delay = phaseDelay[phase];
    if (delay === undefined) return;
    const id = window.setTimeout(() => dispatch({ type: "advance", toolCount }), delay * speed);
    return () => window.clearTimeout(id);
  }, [state, scenario, speed, toolCount]);

  const start = useCallback(() => dispatch({ type: "start" }), []);
  const approve = useCallback(() => dispatch({ type: "approve" }), []);
  const decline = useCallback(() => dispatch({ type: "decline" }), []);
  const reset = useCallback(() => dispatch({ type: "reset" }), []);

  return { state, start, approve, decline, reset };
}
