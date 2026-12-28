# DARK BITES

Online ordering platform for DARK BITES, a bakery and café in Deoria, Uttar Pradesh. Customers browse the menu, check delivery to their address, pick a delivery or pickup slot and pay online or on delivery. Staff manage orders, the menu and opening hours from an admin dashboard.

> Status: in development. See the roadmap for progress.

## Tech stack

| Layer           | Technology                                       |
| --------------- | ------------------------------------------------ |
| API             | NestJS, TypeScript                               |
| Database        | PostgreSQL 17, Prisma ORM                        |
| Website         | Next.js, TypeScript                              |
| Payments        | Razorpay (online) and cash on delivery           |
| Testing         | Vitest, Supertest, Playwright                    |
| Code quality    | ESLint, Prettier, Husky, lint-staged, commitlint |
| CI/CD (planned) | GitHub Actions                                   |
| Hosting         | Railway, Cloudflare                              |

## Repository structure

```text
dark-bites/
├── apps/
│   ├── api/            # NestJS backend (coming in Phase 2)
│   └── web/            # Next.js website and admin dashboard (coming in Phase 9)
├── packages/
│   └── api-client/     # Typed API client generated from the API's OpenAPI spec
├── docs/
│   ├── adr/            # Architecture decision records
│   └── git-workflow.md
└── package.json        # Root scripts that run across all apps
```

This is a **pnpm monorepo**: one repository, several projects, one install.

## Prerequisites

- Node.js 24 (see `.nvmrc`)
- pnpm 10.28
- PostgreSQL 17
- Git

## Getting started

```powershell
git clone https://github.com/hardikgaurr/DarkBites-Bakery.git
cd DarkBites-Bakery
pnpm install
```

`pnpm install` also installs the Git hooks.

## Scripts

Run from the repository root:

| Command             | What it does                                        |
| ------------------- | --------------------------------------------------- |
| `pnpm lint`         | Check all code with ESLint                          |
| `pnpm lint:fix`     | Fix ESLint problems that can be fixed automatically |
| `pnpm format`       | Format all files with Prettier                      |
| `pnpm format:check` | Check formatting without changing files             |
| `pnpm typecheck`    | Type-check every app                                |
| `pnpm test`         | Run every app's tests                               |
| `pnpm build`        | Build every app                                     |

## Code quality

- **TypeScript strict mode** for every app, from `tsconfig.base.json`.
- **ESLint** with type-aware rules, so un-awaited promises and unsafe `any` are errors.
- **Prettier** formats everything the same way.
- **Pre-commit hook:** ESLint and Prettier run on staged files.
- **Commit-msg hook:** messages must follow [Conventional Commits](https://www.conventionalcommits.org/).

See [docs/git-workflow.md](docs/git-workflow.md) for the full workflow, and [docs/adr](docs/adr) for architecture decisions.
