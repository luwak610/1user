# Branch Templates

## Candidate Pool Template

Use when final decision is `candidate_pool`.

### Analysis Mode Output

Return a candidate-ready artifact with:

- title
- frontmatter block
- one-line judgment
- why it belongs in the candidate pool
- content category
- current value judgment
- environment fit
- what must be validated
- best search keywords
- monetization direction
- suggested future system destination
- next smallest validation step

The frontmatter should prefer:

- `title`
- `status: candidate`
- `updated_at`
- `candidate_type`
- `source_channel`
- `source_ref`
- `priority`
- `verification_state: pending`
- `system_target`
- `monetization_target`
- `environment_fit`
- `final_decision: candidate_pool`
- `tags`

### Write Mode Output

When `ob=` is present:

- write a note under `30_projects/00_candidate_pool/`
- follow the candidate pool template structure
- use `candidate_type`, `verification_state`, `system_target`, and `monetization_target`
- infer `source_channel` and `source_ref` from the intake context when possible
- end the response with the exact file path that was written

## Admit To System Template

Use when final decision is `admit_to_system`.

### Analysis Mode Output

Return:

- what it is
- where it belongs
- why it belongs there
- what must be added before full adoption
- smallest implementation step
- a ready-to-paste note body or implementation stub

If the most natural destination is still operational rather than durable knowledge, prefer:

- a `30_projects/` control note for project rules, workflow definitions, or execution plans
- a `10_distilled` note only when the content is already validated and reusable
- a `40_outputs` draft only when the content is already in content-product shape

### Write Mode Output

When `ob=` is present:

- choose exactly one destination
- write the minimum valid note or artifact for that destination
- do not create multiple notes unless the user explicitly asks
- if the destination would otherwise be ambiguous, prefer a `30_projects/` control note
- end the response with the exact file path that was written

## Record As Lead Template

Use when final decision is `record_as_lead`.

### Analysis Mode Output

Return:

- what discovery value remains
- why not now
- when to revisit
- best keywords to preserve
- minimal storage recommendation

### Write Mode Output

When `ob=` is present:

- write a lightweight note under `30_projects/00_candidate_pool/`
- keep it shorter than a candidate note
- set it up as a parked lead, not a validated asset
- use lead-oriented frontmatter values such as `status: candidate`, `candidate_type: lead`, and `verification_state: parked`
- end the response with the exact file path that was written

## Discard Template

Use when final decision is `discard`.

### Analysis Mode Output

Return:

- one-line discard reason
- noise type
- why it does not enter the system
- optional future filtering rule

### Write Mode Output

When `ob=` is present:

- do not write by default
- only write if the user explicitly asks to archive discard decisions
