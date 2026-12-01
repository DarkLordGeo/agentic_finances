---
name: agent-workflows
description: How LedgerPilot models agent runs (understand, plan, coordinate, execute, approve, verify, report) in the demo and in the future backend. Use when editing scenarios, the run state machine, or designing the real orchestration.
---

# Agent workflows

## Lifecycle (keep identical across UI copy, demo and backend)
Understand -> Plan -> Coordinate -> Execute -> Request approval -> Verify -> Report.

## Demo implementation
- State machine: `src/hooks/useAgentRun.ts` (`idle → received → interpreting → planning → executing → awaiting-approval → verifying → complete | declined`). Pure reducer, timers only in one effect, speed 0 for reduced motion.
- Derived statuses: `src/lib/runModel.ts` maps run state to plan-task and tool statuses. Every `ToolCall` must reference its `task` id.
- Scenarios: `src/data/scenarios/*.ts`. Each needs interpretation, plan with dependencies, tool calls, one artifact, one approval, verification lines and a report with outcomes, unresolved items and next actions. Check arithmetic (totals, deltas) by hand; the dashboard reuses these numbers.
- Never imply real effects: tool results are labelled simulated; reports end with "Simulation only".

## Rules for the real backend
- Approval is a hard gate enforced outside the model: any action that spends money, contacts a third party, or shares data creates an approval record and the run pauses (durable workflow state, e.g. LangGraph interrupt/checkpointer or AI SDK tool approval). No auto-approve on timeout.
- Spending limits are code, per agent / supplier / category, checked before an approval request and again before execution.
- Specialists get least-privilege tool scopes per task; the orchestrator owns the plan.
- Verification compares executed parameters to the approved request; mismatch stops the run and alerts a human.
- Audit log is append-only: tool call inputs/outputs (redacted), approvals with actor and timestamp, failures and retries. Trace every run (OpenTelemetry-compatible).
- Failure recovery: idempotency keys on side-effecting tools, bounded retries with backoff, compensating actions for drafts, and a clear "what happened" report.
