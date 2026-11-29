
# Project 03 — Architecture

## Purpose

Evidence-Based Milestone Adjudication Engine is an experimental
GenLayer Intelligent Contract for evaluating milestone completion
against explicit criteria and submitted evidence.

## Execution Flow

1. A user submits a milestone title, criteria and evidence.
2. Deterministic code validates the inputs.
3. The leader independently evaluates the evidence.
4. Validators independently evaluate the same original evidence.
5. The custom Equivalence Rule compares:
   - Derived outcome
   - Evidence sufficiency
   - Critical failure status
   - Score difference (maximum 10 points)
6. GenLayer consensus determines whether the leader result is accepted.
7. Only the accepted result is stored.

## Outcome Rules

- ACCEPTED: sufficient evidence, no critical failure, score >= 75.
- INSUFFICIENT EVIDENCE: evidence is insufficient or score is 60–74.
- REJECTED: critical failure exists or score is below 60.

## Security

- User inputs are treated as untrusted data.
- Evidence cannot override system instructions.
- Input lengths are bounded.
- Invalid AI responses are rejected.
- Storage occurs after consensus returns an accepted result.

## Limitations

- The prototype evaluates supplied evidence only.
- It does not independently prove that documents are authentic.
- Scores are AI-assisted assessments, not objective facts.
- It does not transfer funds or automatically release payments.
- Validator agreement does not guarantee factual correctness.
