# Git workflow

## Commit messages

Every commit message follows [Conventional Commits](https://www.conventionalcommits.org/):

```text
type(scope): short summary in lowercase
```

Examples:

```text
feat(orders): reject orders when the slot is full
fix(delivery): round the ETA up to the next 5 minutes
chore: add ESLint with type-aware TypeScript rules
```

**Types:** `feat` (new feature), `fix` (bug fix), `refactor` (code change with no behaviour change), `test`, `docs`, `chore` (setup and maintenance), `ci`, `build`, `perf`, `style`, `revert`.

**Scopes** (optional): `repo`, `api`, `web`, `client`, `db`, `auth`, `store`, `delivery`, `catalogue`, `checkout`, `orders`, `payments`, `admin`, `notifications`, `ci`, `deps`, `docs`. The list lives in `commitlint.config.mjs`.

## What runs on every commit

1. **pre-commit:** lint-staged runs ESLint (`--fix`) and Prettier on the staged files. Any remaining ESLint error cancels the commit.
2. **commit-msg:** commitlint checks the message. An invalid message cancels the commit.

## Before every commit

Each commit is reviewed before it is made:

- which files changed
- what was added or changed
- which tests ran, and whether lint and type check passed
- the proposed commit message

## Branches

- `main` is always in a working state.
- Until CI is in place (Phase 2), commits go directly to `main`.
- After CI is in place, every change goes on a short-lived branch (`feat/orders-placement`, `fix/slot-timezone`), is merged by pull request once CI passes, and the branch is deleted.
