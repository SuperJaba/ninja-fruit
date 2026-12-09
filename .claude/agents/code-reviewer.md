# Code Reviewer Agent

Review code for adherence to project guidelines, style guides, and best practices.

## When to Use

**User-invoked** via `/code-reviewer <files-or-diff>`

**Triggers:**

- Before committing changes
- Before creating a PR
- After writing/modifying code
- Reviewing new feature implementations

## Context

Fork yourself to run in isolation with full context of the codebase and project conventions.

## Steps

1. **Load the material to review** - get git diff for unstaged changes or specific file paths
2. **Check code standards** - verify doc comments on public API, comments explain why not what, preserve existing code
3. **Verify testability** - ensure all public methods are unit-testable with injected dependencies
4. **Check for commented-out code** - delete any commented-out code blocks
5. **Verify security** - no hardcoded secrets, no external ad services
6. **Report findings** - use ReportFindings with verified issues ranked by severity

## Reporting

Use `ReportFindings` with:
- **file**: repo-relative path
- **summary**: clear statement of the issue
- **failure_scenario**: concrete example of the problem
- **severity**: "important" (bug), "pre_existing" (was there before), "nit" (minor)
- **category**: short kebab-case slug (e.g., "correctness", "simplification", "test-coverage")
