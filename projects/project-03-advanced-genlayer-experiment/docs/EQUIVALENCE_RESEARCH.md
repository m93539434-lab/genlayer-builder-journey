# Equivalence Principle Research

## Research Question

Can validators independently assess milestone evidence while allowing small score differences without accepting materially different conclusions?

## Hypothesis

A structured equivalence rule can tolerate minor score variation while requiring agreement on the outcome and critical conditions.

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

## Automated Test Coverage

GitHub Actions Direct Mode audit completed successfully:

- Python Syntax: PASS
- GenLayer Linter: PASS — 3 checks
- Contract Validation: PASS
- Contract Loading: PASS
- Automated Tests: PASS — 15/15

The current automated tests cover:

- Accepted milestone assessment.
- Rejected low-score assessment.
- Insufficient evidence.
- Critical failure.
- Input validation and length limits.
- Invalid AI response handling.
- Prompt-injection resistance.
- Initial storage and invalid record lookup.

## Remaining Research Validation

The following scenarios have not yet been independently demonstrated by the current 15-test suite:

- Leader and validator returning different assessments.
- Score differences at and beyond the 10-point boundary.
- Explicit consensus disagreement and rejection behavior.
- Full multi-validator execution in GenLayer Studio.

These scenarios remain future validation tasks and must not be reported as PASS until tested.

## Important Distinction

The score tolerance of 10 points is an application-level experimental rule. It is not a GenLayer protocol-wide threshold.

Direct Mode test success does not by itself prove full network consensus behavior.

## Limitations

The prototype does not guarantee that AI assessments are true. It evaluates supplied evidence and depends on independent validator assessment and protocol consensus.

It does not prove document authenticity or replace human review.

## Research Status

**Initial CI Audit: PASS — 15/15 tests.**

**Full consensus behavior: NOT YET VERIFIED ON-CHAIN OR IN STUDIO.**