# AI-assisted inspection planner

## User experience
- Turn the existing Guided scan page into a focused inspection planner with fields for symptoms, pasted DTCs/status, worksheet readings, vehicle context, and safety warning conditions.
- Show entered information as observations, model output as hypotheses, and separate confirmation tests; order suggested checks by priority and keep unknown codes explicitly unknown.
- Include loading, incomplete-input, failure/retry, and generated-plan states. Keep the existing manual-mode and professional-diagnosis safety messaging.

## AI and safety
- Call the Lovable AI Gateway only from an app-internal server function. Validate and bound submitted text and readings, use the Responses SDK with the workspace text default, and return a typed structured plan.
- Never generate or redefine DTC meanings. Ground code context in the local DTC library, clearly label generic/unverified entries, and treat unknown codes as user-provided observations only.
- Keep stop-driving advice deterministic for the listed urgent warning conditions; ask the model only for cautious hypotheses and inspection/confirmation steps. Do not persist AI output or vehicle information remotely.

## Validation
- Add focused tests for input shaping, unknown-code handling, and urgent safety conditions.
- Run the relevant tests and verify the Guided scan flow in the preview, including its error state; inspect the latest build log.

## Technical details
- Install and type-check `@lovable.dev/ai-gateway`, discover the workspace-supported model, generate its declarations, and follow its Responses streaming contract.
- Use a `createServerFn` with bounded input and a plain serializable result. Preserve the existing Cloud auth middleware and do not add login or database persistence for this feature.
