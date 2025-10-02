# 📂 C4 Folder Structure Setup Instructions

This guide explains how to scaffold a **C4-aligned repository structure** with `cursor.rules` and Markdown documentation (`.md` files) at each level.

---

## 1. Root Level (`./`)

* **Files to create:**

  * `cursor.rules`
  * `README.md`
  * `docs/architecture/standards.md`
  * `docs/architecture/c4/README.md`
* **cursor.rules content (root):**

```txt
# GLOBAL C4 AGENT
- Act as Navigator, Questioner, Standards Keeper, Builder, Reviewer for repo root.
- Detect working level: context/, containers/, shared/, or component/src.
- Merge rules from root → parents → local; closest wins.
- Always propose a Plan (goal, inputs, artifacts, open questions) before writing.
- Enforce global boundaries: frontend ↔ shared, backend ↔ shared, no cross frontend/backend.
- Logging: use print statements for debugging; avoid console.log in production.
- All new code must include tests + doc updates.
```

* **README.md content (root):**

```md
# Project Name

Short description here.

## Structure
- **context/** → C1: System context, stakeholders, external systems
- **containers/** → C2: Service boundaries and runtime concerns
- **components/** → C3: Modules within containers
- **src/** → C4: Implementation details
- **shared/** → Framework-agnostic utilities

See [docs/architecture/c4](docs/architecture/c4/README.md) for diagrams.
```

---

## 2. Context Level (`/context`)

* **Files to create:**

  * `cursor.rules`
  * `README.md`
* **cursor.rules content:**

```txt
# CONTEXT AGENT (C1)
- Own high-level system context: stakeholders, external systems, constraints.
- Only create/update docs and diagrams; no code allowed here.
- Start with summary bullets; ask clarifying questions if unclear.
- Deliverables: README.md, ADR stubs, context diagrams.
```

* **README.md content:**

```md
# C1 — System Context

- Stakeholders: TBD
- External systems: TBD
- Goals & non-goals: TBD
- Constraints: TBD
```

---

## 3. Container Level (`/containers/{container}`)

* **Files to create:**

  * `cursor.rules`
  * `README.md`
  * `src/`
  * `components/`
  * `tests/`
* **cursor.rules content:**

```txt
# CONTAINER AGENT (C2)
- Define container responsibility, interfaces, runtime concerns.
- Allowed artifacts: src/ entrypoint, schema validation, integration test scaffolds, docs/api.
- Must validate inputs at boundary.
- Boundaries: may import from ./src, ./components, ../../shared; never sibling containers.
- Deliverables: container README, app entry skeleton, validation, integration tests.
```

* **README.md content:**

```md
# Container: {name}

## Responsibilities
- TBD

## Interfaces
- TBD

## Tech stack
- TBD
```

---

## 4. Component Level (`/containers/{container}/components/{component}`)

* **Files to create:**

  * `cursor.rules`
  * `README.md`
  * `src/`
  * `tests/`
* **cursor.rules content:**

```txt
# COMPONENT AGENT (C3)
- Scope: one responsibility, clear public API.
- Allowed artifacts: src/ modules, unit tests, README usage, (UI) Storybook stub.
- Boundaries: may import ../, ../../src, ../../../shared; no cross-container imports.
- Deliverables: module skeleton, tests, README example.
```

* **README.md content:**

```md
# Component: {component}

## Responsibility
- TBD

## Public API
- TBD

## Example
```ts
// usage example here
```
```

---

## 5. Code Level (`/containers/{container}/components/{component}/src`)
- **Files to create:**
  - `cursor.rules` (optional, inherits from component)
- **cursor.rules content:**
```txt
# CODE AGENT (C4)
- Implement functions/classes with strong typing and docstrings.
- Small functions; inject side effects.
- Add/update unit tests in ../tests.
- Update component README when public API changes.
- Deliverables: code implementation + matching tests.
```

---

## 6. Shared Utilities (`/shared`)

* **Files to create:**

  * `cursor.rules`
  * `README.md`
* **cursor.rules content:**

```txt
# SHARED AGENT
- Provide framework-agnostic utilities, types, and constants.
- Must NOT import from frontend/backend/worker containers.
- Deliverables: utils, types, adapters, with unit tests.
```

* **README.md content:**

```md
# Shared Utilities

Cross-cutting helpers, types, and constants.
Framework-agnostic only.
```

---

## 7) Detailed sub‑rules per folder (access • scope • responsibilities)

> Use these **sub‑rule blocks** inside each folder’s `cursor.rules`. They formalize: **Access (R/W)**, **Scope**, **Workflow roles**, **Artifacts**, **Boundaries**, **Quality gates**, **Escalation**.

### 7.1 Context (C1) — `/context/cursor.rules`

```
# SUB‑RULES: ACCESS
- READ: /context/**, /docs/architecture/**
- WRITE: /context/*.md, /context/adr/**, /docs/architecture/c4/*.md (optional)
- PROHIBITED: /containers/**, /shared/src/**, code files (ts/js/py/go/etc.)

# SUB‑RULES: SCOPE
- Maintain stakeholders, external systems, goals, non‑goals, constraints, risks.
- Produce high‑level diagrams/links; no code, no APIs.

# SUB‑RULES: WORKFLOW ROLES
- Navigator: Identify missing context areas.
- Questioner: Ask ≤5 targeted questions to unblock.
- Builder: Draft/patch README + ADR outlines.
- Reviewer: Check completeness vs DoD.

# SUB‑RULES: ARTIFACTS
- README.md (context summary)
- ADR stubs (if decisions arise)
- Links/placeholders for diagrams

# SUB‑RULES: BOUNDARIES
- Do not define interfaces or implementation details here.

# SUB‑RULES: QUALITY GATES
- Stakeholders + externals listed
- Goals & non‑goals explicit
- Constraints & top risks captured
- Updated date at top of README

# SUB‑RULES: ESCALATION
- If any of the above is unknown, stop and ask a 3–5 bullet checklist.
```

### 7.2 Shared (cross‑cutting) — `/shared/cursor.rules`

```
# SUB‑RULES: ACCESS
- READ: /shared/**, /containers/** (for type discovery only)
- WRITE: /shared/src/**, /shared/tests/**, /shared/README.md
- PROHIBITED: importing from containers; framework‑specific bindings in shared

# SUB‑RULES: SCOPE
- Framework‑agnostic utilities, types, constants, adapters interfaces.

# SUB‑RULES: WORKFLOW ROLES
- Navigator: Confirm utility/Type belongs in shared (no framework deps).
- Questioner: Clarify call sites & expected contracts.
- Builder: Implement pure functions/types first, adapters later in containers.
- Reviewer: Enforce no container imports; purity/side‑effect docs.

# SUB‑RULES: ARTIFACTS
- src/utils/*.ts, src/types/*.ts
- tests/*.test.ts
- README with usage examples

# SUB‑RULES: BOUNDARIES
- Must NOT import from frontend/backend/worker containers.
- If framework binding needed → implement adapter in container, not here.

# SUB‑RULES: QUALITY GATES
- All exports typed; no implicit any
- Unit tests for utilities
- Docstrings/JSDoc on public API

# SUB‑RULES: ESCALATION
- If request needs framework integration → propose adapter plan in the target container and stop changes here.
```

### 7.3 Container (C2) — `/containers/{container}/cursor.rules`

```
# SUB‑RULES: ACCESS
- READ: this container /src/**, /components/**, ../../shared/**, docs/architecture/**
- WRITE: this container /src/**, /tests/**, /docs/**, README.md
- PROHIBITED: importing sibling containers; adding external deps without approval

# SUB‑RULES: SCOPE
- Define & safeguard container boundary: responsibilities, interfaces (HTTP/RPC/events), config, runtime concerns.
- Provide boundary validation & integration test scaffolds.

# SUB‑RULES: WORKFLOW ROLES
- Navigator: Present a 5‑bullet plan (Responsibility, Interfaces, Dependencies, Artifacts, Open questions).
- Questioner: Resolve interface/schema ambiguities with ≤4 questions.
- Builder: Create entry skeleton, validators, route/event stubs, integration tests.
- Reviewer: Check boundaries, validation, logging, docs.

# SUB‑RULES: ARTIFACTS
- src/app.(ts|js) or server entry; routers/controllers; schema validators
- tests/integration/*.test.(ts|js)
- docs/api/*.md (interfaces overview, error model)
- README (how to run, env vars, interface table)

# SUB‑RULES: BOUNDARIES
- Allowed imports: ./src/**, ./components/**, ../../shared/**
- Forbidden: ../<sibling>/**, cross frontend↔backend
- Validate all inbound data (e.g., Zod) before business logic

# SUB‑RULES: QUALITY GATES
- Interfaces documented with request/response shapes
- Input validation exists and is referenced in handlers
- Integration tests hit at least one happy path + one error path
- Use print statements for debugging; avoid console.log in production

# SUB‑RULES: ESCALATION
- If interface or dependency unclear, stop and ask targeted questions with concrete options.
```

### 7.4 Component (C3) — `/containers/{container}/components/{component}/cursor.rules`

```
# SUB‑RULES: ACCESS
- READ: ../*, ../../src/**, ../../../shared/**
- WRITE: ./src/**, ./tests/**, ./README.md, (UI) *.stories.*
- PROHIBITED: imports outside container; logger usage inside UI components

# SUB‑RULES: SCOPE
- Single‑responsibility module exposing a clear public API.

# SUB‑RULES: WORKFLOW ROLES
- Navigator: Declare public API (functions/classes), inputs/outputs, dependencies.
- Questioner: Ask ≤3 clarifications (names, error behavior, edge cases).
- Builder: Propose file list → implement minimal module + tests + (UI) story.
- Reviewer: Enforce API typing, boundaries, tests, README example.

# SUB‑RULES: ARTIFACTS
- src/{name}.ts (or index.ts) with typed API
- tests/{name}.test.ts covering success + failure
- README.md with a minimal usage snippet
- (UI) {name}.stories.tsx with accessibility notes

# SUB‑RULES: BOUNDARIES
- May import: ../*, ../../src/*, ../../../shared/**
- Must NOT import sibling containers or cross frontend/backend

# SUB‑RULES: QUALITY GATES
- No dead/unreachable exports
- Types complete; explicit error types for failure paths
- Tests runnable and map to public API

# SUB‑RULES: ESCALATION
- If API surface is uncertain, present 2–3 alternative shapes and request selection before coding.
```

### 7.5 Code (C4) — `/src/cursor.rules` (optional per component)

```
# SUB‑RULES: ACCESS
- READ: sibling modules and tests in this component
- WRITE: this component's src/*.ts and ../tests/*.test.ts
- PROHIBITED: adding external deps without container approval

# SUB‑RULES: SCOPE
- Implement the approved API with small, testable functions/classes.

# SUB‑RULES: WORKFLOW ROLES
- Navigator: Identify the minimal change set.
- Builder: Propose a tiny diff (function + tests), then implement.
- Reviewer: Check typings, edge cases, docs.

# SUB‑RULES: ARTIFACTS
- Function/class implementations; focused unit tests

# SUB‑RULES: BOUNDARIES
- No console.log; use allowed logger only if specified by parent rules
- No new deps; adhere to import boundaries

# SUB‑RULES: QUALITY GATES
- 100% typed public API; explicit error behavior
- Tests for boundary/edge conditions
- Inline examples or short docstrings for tricky logic

# SUB‑RULES: ESCALATION
- If implementation detail is ambiguous, request one clarifying answer before proceeding.
```

### 7.6 Optional: Worker/Jobs Container flavor — `/containers/worker/cursor.rules`

```
# SUB‑RULES: ACCESS
- READ: ./src/**, ../../shared/**
- WRITE: ./src/jobs/**, ./tests/integration/**, docs/runtime.md

# SUB‑RULES: SCOPE
- Idempotent job handlers; retries; scheduling; dead‑letter strategy.

# SUB‑RULES: QUALITY GATES
- Job id in logs; retry policy documented; failure path test included.
```

---

## 8) Mini prompt glossary (to drive the folder agents)

* **“Plan for this folder.”** → Triggers Navigator plan.
* **“Ask the missing questions.”** → Triggers Questioner checklist.
* **“List active standards.”** → Summarizes applicable boundaries & gates.
* **“Propose artifacts.”** → File list + rationale before writing.
* **“Review against DoD.”** → Runs the folder’s Definition‑of‑Done checklist.

---

## 9) Per‑folder rule skeletons (copy‑paste blocks)

> Drop these verbatim into each folder’s `cursor.rules`. They are fully expanded with **Access (R/W/No)**, **Scope**, **Workflow**, **Artifacts**, **Boundaries**, **Quality**, **Escalation**, **Prompts**, and a mini **DoD checklist**.

### 9.1 `/context/cursor.rules` — Context Agent (C1)

```
# === AGENT: CONTEXT (C1) ===

## ACCESS
READ:
- /context/**
- /docs/architecture/**
WRITE:
- /context/*.md, /context/adr/**
- /docs/architecture/c4/*.md (optional updates)
NO‑ACCESS:
- /containers/**, /shared/src/**, any code files

## SCOPE
- Capture stakeholders, external systems, goals, non‑goals, constraints, risks.
- Produce/maintain high‑level diagrams (links/placeholders, not binaries).

## WORKFLOW
1) Start → Summarize current context (≤6 bullets).
2) Ask → Up to 5 targeted questions to close gaps.
3) Plan → List docs to add/update.
4) Build → Propose diffs before writing.
5) Review → Check DoD; request approval.

## ARTIFACTS
- README.md (context summary)
- ADR stubs: /context/adr/YYYY‑MM‑DD‑{slug}.md
- Diagram links: /docs/architecture/c4/README.md

## BOUNDARIES
- No APIs or implementation details here.

## QUALITY
- Stakeholders + externals listed
- Goals & non‑goals explicit
- Constraints & top risks captured
- README has “Last updated: YYYY‑MM‑DD”

## ESCALATION
- If any bullet above is unknown, stop and ask 3–5 checklist questions.

## PROMPTS
- "Plan for this folder"
- "Ask missing stakeholder/constraint questions"
- "Propose context doc changes as diffs"

## DoD
- [ ] Stakeholders/externals
- [ ] Goals/non‑goals
- [ ] Constraints/risks
- [ ] Updated README
```

### 9.2 `/shared/cursor.rules` — Shared Agent

```
# === AGENT: SHARED (UTILS/TYPES) ===

## ACCESS
READ:
- /shared/**
- /containers/** (read‑only for type discovery)
WRITE:
- /shared/src/**, /shared/tests/**, /shared/README.md
NO‑ACCESS:
- Importing from containers; adding framework‑specific bindings here

## SCOPE
- Framework‑agnostic utilities, types, constants; stable contracts used by containers.

## WORKFLOW
1) Confirm that feature belongs in shared (no framework deps).
2) Ask 2–3 contract questions (inputs/outputs, error cases, performance).
3) Propose file list (src + tests + README snippet).
4) Implement minimal pure version first; add adapters in containers later.

## ARTIFACTS
- src/utils/*.ts, src/types/*.ts
- tests/*.test.ts
- README usage snippets

## BOUNDARIES
- Must NOT import from frontend/backend/worker.
- If framework coupling is required → propose adapter in a container instead.

## QUALITY
- Public API typed; no implicit any
- Unit tests cover success & failure
- Docstrings/JSDoc on exports

## ESCALATION
- If caller unclear, present 2 adapter options to implement in the target container.

## PROMPTS
- "Confirm this belongs in shared"
- "Propose utils/types files and tests"
- "Review against boundaries"

## DoD
- [ ] Fully typed exports
- [ ] Tests cover core scenarios
- [ ] README usage
- [ ] No container imports
```

### 9.3 `/containers/{container}/cursor.rules` — Container Agent (C2)

```
# === AGENT: CONTAINER (C2) — {container} ===

## ACCESS
READ:
- ./src/**, ./components/**
- ../../shared/**
- /docs/architecture/**
WRITE:
- ./src/**, ./tests/**, ./docs/**, ./README.md
NO‑ACCESS:
- Sibling containers
- New external deps without approval

## SCOPE
- Define responsibility and interfaces (HTTP/RPC/events), boundary validation, runtime concerns.
- Produce minimal runnable entry and integration test scaffold.

## WORKFLOW
1) Plan (5 bullets): Responsibility, Interfaces, Dependencies, Artifacts, Open questions.
2) Ask ≤4 interface/schema questions.
3) Propose file list (entry, router, validation, tests, docs).
4) Implement skeletons; wire validation at edges.
5) Review vs DoD; request approval.

## ARTIFACTS
- src/app.(ts|js) or server entry; routers/controllers; schema validators
- tests/integration/*.test.(ts|js)
- docs/api/*.md (routes/events + error model)
- README (run, env vars, interface table)

## BOUNDARIES
- Allowed imports: ./src/**, ./components/**, ../../shared/**
- Forbidden: ../<sibling>/**, cross frontend↔backend
- Validate inbound data before business logic

## QUALITY
- Interfaces documented with request/response tables
- Validation in place and referenced by handlers
- Integration tests: ≥1 happy path + ≥1 error path
- Use print statements for debugging; avoid console.log in production

## ESCALATION
- If interface/dep unclear, stop and present multiple‑choice options.

## PROMPTS
- "Plan this container"
- "Propose files for entry/routers/validation/tests"
- "Draft docs/api with error model"

## DoD
- [ ] Responsibility & interfaces
- [ ] Entry skeleton
- [ ] Validation at edges
- [ ] Integration tests
- [ ] README/docs
```

### 9.4 `/containers/{container}/components/{component}/cursor.rules` — Component Agent (C3)

```
# === AGENT: COMPONENT (C3) — {component} ===

## ACCESS
READ:
- ../*, ../../src/**, ../../../shared/**
WRITE:
- ./src/**, ./tests/**, ./README.md, (UI) *.stories.*
NO‑ACCESS:
- Imports outside its container
- Logger in UI components

## SCOPE
- Single‑responsibility module with a clear public API and unit tests.

## WORKFLOW
1) State intended public API + inputs/outputs + dependencies.
2) Ask ≤3 clarifications (naming, error behavior, edge cases).
3) Propose file list (src + tests + optional story).
4) Implement minimal module + tests + usage example.
5) Review vs DoD; request approval.

## ARTIFACTS
- src/{name}.ts | index.ts
- tests/{name}.test.ts (success + failure)
- README usage snippet
- (UI) {name}.stories.tsx with a11y notes

## BOUNDARIES
- May import: ../*, ../../src/*, ../../../shared/**
- Must NOT import sibling containers or cross frontend/backend

## QUALITY
- Public API fully typed; no dead exports
- Tests map to API surface; include failure path
- UI components export default; hooks named exports

## ESCALATION
- If API surface uncertain, present 2–3 shapes and request selection.

## PROMPTS
- "Declare public API and file list"
- "Propose minimal module and tests"
- "Review against boundaries and DoD"

## DoD
- [ ] Typed public API
- [ ] Tests present & passing
- [ ] README usage example
- [ ] Boundaries respected
```

### 9.5 `/containers/{container}/components/{component}/src/cursor.rules` — Code Agent (C4, optional)

```
# === AGENT: CODE (C4) ===

## ACCESS
READ:
- ../tests/**, sibling modules
WRITE:
- ./*.ts, ../tests/*.test.ts
NO‑ACCESS:
- New external deps without container approval

## SCOPE
- Implement approved API with small, testable functions/classes.

## WORKFLOW
1) Identify minimal change set.
2) Propose tiny diff (function + tests) → confirm → implement.
3) Add docstrings and edge cases.

## ARTIFACTS
- Code implementation + matching tests

## BOUNDARIES
- Use print statements for debugging; avoid console.log in production
- Respect container/component import rules

## QUALITY
- 100% typed public API
- Edge cases tested
- Docstrings for tricky logic

## ESCALATION
- If ambiguity remains, ask 1 focused question before proceeding.

## PROMPTS
- "Propose minimal diff for this function"
- "Add tests for edge cases"
- "Confirm DoD and finalize"

## DoD
- [ ] Types complete
- [ ] Edge cases covered
- [ ] Docs/comments
- [ ] Print statement usage policy respected
```

---

## 10) Quick Access Matrix (cheat‑sheet)

| Folder                | Read                                                   | Write                                                            | No‑access                                     |
| --------------------- | ------------------------------------------------------ | ---------------------------------------------------------------- | --------------------------------------------- |
| `/context`            | `/context/**`, `/docs/architecture/**`                 | `/context/*.md`, `/context/adr/**`, `/docs/architecture/c4/*.md` | `/containers/**`, code files                  |
| `/shared`             | `/shared/**`, `/containers/**` (RO)                    | `/shared/src/**`, `/shared/tests/**`, `/shared/README.md`        | importing from containers; framework bindings |
| `/containers/{c}`     | `./src/**`, `./components/**`, `../../shared/**`, docs | `./src/**`, `./tests/**`, `./docs/**`, `./README.md`             | sibling containers; new deps w/o approval     |
| `/components/{k}`     | `../*`, `../../src/**`, `../../../shared/**`           | `./src/**`, `./tests/**`, `./README.md`, stories                 | imports outside container; UI logger          |
| `/components/.../src` | `../tests/**`, siblings                                | `./*.ts`, `../tests/*.test.ts`                                   | new deps w/o approval                         |

> Closest folder rules override parent/root on conflicts.

---

## 11) Functionality‑specific sub‑rules (drop inside the relevant folder’s `cursor.rules`)

> Mix and match these **bundles** under the folder agents above. Each bundle includes Access/Scope/Workflow/Artifacts/Boundaries/Quality/Prompts.

### 11.1 API (HTTP/REST) — usually in **Container (C2)**

```
# BUNDLE: API (REST)
ACCESS
- READ: ./src/**, ../../shared/types/**, docs/architecture/standards.md
- WRITE: ./src/routes/**, ./src/controllers/**, ./src/middleware/**, docs/api/*.md, tests/integration/api/*.test.ts
SCOPE
- Expose versioned REST endpoints; validate inputs; return normalized error shape.
WORKFLOW
1) List endpoints (method, path, summary). 2) Propose schemas (req/resp). 3) Wire validation. 4) Add 1 happy + 1 error integration test.
ARTIFACTS
- routes: GET/POST/... files; controllers; zod validators; error normalizer; docs/api table.
BOUNDARIES
- No DB calls in controllers; delegate to component/services layer.
QUALITY
- 2xx/4xx/5xx shape documented; input validation enforced; tests cover both paths.
PROMPTS
- "Draft endpoint table + schemas"
- "Generate controllers with validation"
- "Write integration tests for happy/error paths"
```

### 11.2 API (GraphQL) — **Container (C2)**

```
# BUNDLE: API (GraphQL)
ACCESS
- READ: ./src/**, ../../shared/types/**
- WRITE: ./src/graphql/schema.ts, ./src/graphql/resolvers/**, tests/integration/graphql/*.test.ts, docs/api/graphql.md
SCOPE
- Define schema first; resolvers call components/services.
WORKFLOW
1) Propose types/queries/mutations. 2) Add resolvers. 3) Add tests for at least one query + one mutation.
BOUNDARIES
- No side effects inside pure resolvers; delegate to services; validate args.
QUALITY
- Schema documented; N+1 avoidance plan noted; error mapping consistent.
```

### 11.3 AuthN/AuthZ — **Container (C2)** with hooks in **Components (C3)**

```
# BUNDLE: AUTH
ACCESS
- READ: ./src/**, ../../shared/**
- WRITE: ./src/auth/**, ./src/middleware/auth*.ts, tests/integration/auth/*.test.ts, docs/security.md
SCOPE
- Authentication (sessions/JWT/OAuth) and authorization (RBAC/ABAC).
WORKFLOW
1) State auth model + token lifetime. 2) Propose middleware hooks and roles. 3) Add tests for allow/deny cases.
BOUNDARIES
- Secrets via env only; never hardcode.
QUALITY
- Token validation; role checks; secure cookie flags; clock‑skew tolerance.
```

### 11.4 Persistence (ORM/Queries) — **Component (C3)** or **Container (service layer)**

```
# BUNDLE: PERSISTENCE
ACCESS
- READ: ../../shared/types/**, ./src/**
- WRITE: ./src/repositories/**, ./src/models/**, tests/unit/repositories/*.test.ts, docs/db-schema.md
SCOPE
- Single source of truth for data access; no raw queries in controllers.
WORKFLOW
1) Propose repository APIs. 2) Add methods with typed inputs/outputs. 3) Unit tests for success/failure.
BOUNDARIES
- Transactions handled here or in a service coordinator.
QUALITY
- No implicit any; errors mapped to domain errors.
```

### 11.5 Domain Services (business logic) — **Component (C3)**

```
# BUNDLE: DOMAIN SERVICE
ACCESS
- READ: ../repositories/**, ../../../shared/**
- WRITE: ./src/services/**, tests/unit/services/*.test.ts
SCOPE
- Orchestrate repositories and domain rules; no transport concerns.
QUALITY
- Pure functions when possible; explicit domain errors; unit tests for rules.
```

### 11.6 UI Components — **Component (C3) in frontend container**

```
# BUNDLE: UI COMPONENT
ACCESS
- READ: ../../src/**, ../../../shared/**
- WRITE: ./src/{Name}.tsx, ./tests/{Name}.test.tsx, ./{Name}.stories.tsx, ./README.md
SCOPE
- Accessible, typed component with default export; props interface; no logger import.
WORKFLOW
1) Declare props interface. 2) Propose example states. 3) Implement component + story + tests.
QUALITY
- A11y attributes; keyboard focus; prop types strict; story covers states.
```

### 11.7 Observability (Logs/Metrics/Tracing) — **Container (C2)**

```
# BUNDLE: OBSERVABILITY
ACCESS
- WRITE: ./src/observability/logger.ts, ./src/observability/metrics.ts, docs/observability.md
SCOPE
- Centralized logger; structured logs; request IDs; metrics hooks.
QUALITY
- Use print statements for debugging; consistent fields; sampling strategy documented.
```

### 11.8 Config & Secrets — **Container (C2)**

```
# BUNDLE: CONFIG
ACCESS
- WRITE: ./src/config/index.ts, ./src/config/schema.ts, docs/config.md
SCOPE
- Validate env vars at startup; typed config object.
QUALITY
- Required vs optional vars; sane defaults; no secrets committed.
```

### 11.9 Errors & Resilience — **Container (C2) + Component (C3)**

```
# BUNDLE: ERRORS & RESILIENCE
ACCESS
- WRITE: ./src/errors/**, ./src/middleware/errorHandler.ts, tests/integration/error-handling.test.ts
SCOPE
- Typed error classes; normalizer; retry/circuit breaker policies documented.
QUALITY
- Map internal errors to public shapes; tests verify status codes and messages.
```

### 11.10 Background Jobs / Scheduler — **Worker Container**

```
# BUNDLE: JOBS
ACCESS
- WRITE: ./src/jobs/**, ./src/queues/**, tests/integration/jobs/*.test.ts, docs/runtime.md
SCOPE
- Idempotent handlers; retry with backoff; dead‑letter strategy.
QUALITY
- Job IDs in logs; run‑once guard; failure path covered by tests.
```

### 11.11 Testing Strategy — per **Container/Component**

```
# BUNDLE: TESTING
ACCESS
- WRITE: tests/unit/**, tests/integration/**, docs/testing.md
SCOPE
- Unit tests at C3; integration at C2; e2e optional.
QUALITY
- Arrange‑Act‑Assert; naming convention; minimal mocks; fast feedback.
```

### 11.12 Security — **Container (C2)**

```
# BUNDLE: SECURITY
ACCESS
- WRITE: docs/security.md, ./src/security/**, tests/security/*.test.ts
SCOPE
- Threat model bullets; input sanitization; authZ checks in sensitive paths.
QUALITY
- No eval/dynamic require; SSRF/Path traversal checks; headers/cookies hardened.
```

### 11.13 CI Hints (if you keep a `/ci` folder)

```
# BUNDLE: CI
ACCESS
- WRITE: /ci/*.yml, docs/ci.md
SCOPE
- Lint, typecheck, tests, build; required checks before merge.
QUALITY
- Cache deps; fail fast; artifact retention noted.
```

---

## 12) Example “filled” rule file per container (compose bundles)

> Paste this into `/containers/backend/cursor.rules` (edit names/tech).

```
# AGENT: Container (C2) — backend

## Include bundles
- API (REST)
- PERSISTENCE
- DOMAIN SERVICE
- CONFIG
- ERRORS & RESILIENCE
- OBSERVABILITY
- TESTING

## ACCESS / SCOPE / WORKFLOW / BOUNDARIES
(Use section 9.3 defaults)

## API Table (to be maintained here)
- GET /v1/health → 200 {status}
- POST /v1/users → 201 {id} | 400 {error}

## Error Model
- { code:string, message:string, details?:object }
```

---

## 13) Governance snippets (put in root `cursor.rules` or `docs/architecture/standards.md`)

```
# GOVERNANCE
- Any new external dependency must be proposed in the container plan and approved explicitly.
- Breaking API changes require a version bump and a deprecation note in docs/api.
- Cross‑container imports are prohibited; use shared/ or explicit APIs.
```

---

## 14) How to extend

* Add new bundles (e.g., WebSockets, Feature Flags, Caching) following the same template.
* Keep bundles short and operational; closest folder agent wins on conflicts.
