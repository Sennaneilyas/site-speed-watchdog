# Task template

A groomed task has these four sections, in this order. The PM fills them in, see [team/pm.md](team/pm.md). Delete the notes in italics.

```markdown
## Goal

_One or two sentences: what is true when this is done, and for whom. Say what, not how._

## Acceptance criteria

_3 to 6 lines. Someone can look at the result and say yes or no to each one. At least one line covers a failure: bad input, missing data or a service that is down._

- [ ]

## Out of scope

_What someone could be tempted to add here. Each line links to the issue that covers it, or says why we don't do it._

-

## Constraints

- Work only in: _folders or files_
- Read first: _at most 3 files or sections, with links_
- Depends on: _#number, or nothing_
- Must respect: _rules from the docs that matter here, or nothing_
```

## A checkable criterion

| Vague | Checkable |
| --- | --- |
| Errors are handled well | An address without a domain shows "This address is not valid" under the field, and no test starts |
| The import is reliable | Running the import twice for the same week leaves one row per site |
| The page is fast | The page's Lighthouse performance score is 90 or more on the phone setting |
