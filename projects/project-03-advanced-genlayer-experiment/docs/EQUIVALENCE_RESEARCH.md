
# Equivalence Principle Research

## Research Question

Can validators independently assess milestone evidence while
allowing small score differences without accepting materially
different conclusions?

## Hypothesis

A structured equivalence rule can tolerate minor score variation
while requiring agreement on the outcome and critical conditions.

## Experimental Rules

The leader and validators independently evaluate the same:

- Milestone title
- Completion criteria
- Submitted evidence

The validator checks:

1. Same derived outcome.
2. Same evidence sufficiency status.
3. Same critical failure status.
4. Score difference no greater than 10 points.

Explanatory wording is not required to match exactly.

## Test Scenarios

- Identical assessments.
- Small score difference with same outcome.
- Score difference that changes the outcome.
- Different critical failure status.
- Different evidence sufficiency status.
- Malformed assessment.
- Prompt injection inside submitted evidence.

## Important Distinction

The score tolerance of 10 points is an application-level
experimental rule. It is not a GenLayer protocol-wide threshold.

## Limitations

The prototype does not guarantee that AI assessments are true.
It evaluates the evidence supplied to the contract and depends
on the independent validator assessment and protocol consensus.

## Research Status

Planned for execution. Results must be recorded only after
the corresponding tests have actually run.
