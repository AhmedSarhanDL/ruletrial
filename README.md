# Thoth3 Project

> **A C4-Architected Application with Comprehensive Rule-Based Development**

[![Architecture](https://img.shields.io/badge/Architecture-C4-blue)](docs/architecture/c4/README.md)
[![Documentation](https://img.shields.io/badge/Documentation-Aligned-green)](docs/documentation-structure.md)
[![Rules](https://img.shields.io/badge/Rules-Enforced-orange)](.cursor/rules/)
[![Last Updated](https://img.shields.io/badge/Last%20Updated-2024--12--19-lightgrey)](README.md)

## 📋 Table of Contents

- [Overview](#overview)
- [Architecture](#architecture)
- [Project Structure](#project-structure)
- [Development Workflow](#development-workflow)
- [Rules & Standards](#rules--standards)
- [Getting Started](#getting-started)
- [Container Details](#container-details)
- [Component Details](#component-details)
- [Quality Gates](#quality-gates)
- [Troubleshooting](#troubleshooting)
- [Contributing](#contributing)

---

## 🎯 Overview

Thoth3 is a **C4-architected application** that demonstrates enterprise-grade software development practices through a comprehensive rule-based system. The project enforces architectural boundaries, documentation alignment, and quality standards through automated rules and structured workflows.

### Key Features

- **🏗️ C4 Architecture**: Context → Container → Component → Code model
- **📚 Documentation-First**: All code changes require documentation updates
- **🔒 Strict Boundaries**: Enforced access controls prevent architectural drift
- **✅ Quality Gates**: Automated validation of code, tests, and documentation
- **🤖 AI-Assisted Development**: Cursor rules guide development workflows
- **🧪 Test-Driven**: Comprehensive testing at all architectural levels

### Technology Stack

- **Frontend**: React/Next.js with TypeScript
- **Backend**: Node.js with Express.js
- **Validation**: Zod schemas
- **Testing**: Jest + React Testing Library
- **Documentation**: Markdown with automated alignment
- **Architecture**: C4 Model with rule enforcement

---

## 🏛️ Architecture

### C4 Model Implementation

```
┌─────────────────────────────────────────────────────────────┐
│                    SYSTEM CONTEXT (C1)                     │
│  ┌─────────────┐    ┌─────────────┐    ┌─────────────┐     │
│  │   Users     │    │  External   │    │  Business   │     │
│  │             │    │  Systems    │    │ Stakeholders│     │
│  └─────────────┘    └─────────────┘    └─────────────┘     │
└─────────────────────────────────────────────────────────────┘
                              │
┌─────────────────────────────────────────────────────────────┐
│                   CONTAINERS (C2)                          │
│  ┌─────────────────┐              ┌─────────────────┐      │
│  │   Web Container │              │   API Container │      │
│  │                 │              │                 │      │
│  │ • Dashboard     │              │ • User Service  │      │
│  │ • User List     │              │ • Auth Service  │      │
│  └─────────────────┘              └─────────────────┘      │
└─────────────────────────────────────────────────────────────┘
                              │
┌─────────────────────────────────────────────────────────────┐
│                  COMPONENTS (C3)                           │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐        │
│  │   UI        │  │   Business  │  │   Data      │        │
│  │ Components  │  │   Logic     │  │   Access    │        │
│  └─────────────┘  └─────────────┘  └─────────────┘        │
└─────────────────────────────────────────────────────────────┘
                              │
┌─────────────────────────────────────────────────────────────┐
│                     CODE (C4)                              │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐        │
│  │ Functions   │  │   Classes   │  │   Modules   │        │
│  │ & Methods   │  │   & Types   │  │   & Utils   │        │
│  └─────────────┘  └─────────────┘  └─────────────┘        │
└─────────────────────────────────────────────────────────────┘
```

### Architectural Principles

1. **Separation of Concerns**: Each level has distinct responsibilities
2. **Dependency Inversion**: Higher levels depend on abstractions
3. **Interface Segregation**: Clear, focused interfaces
4. **Documentation Alignment**: Code and docs must stay in sync
5. **Quality Gates**: Automated validation at every level

---

## 📁 Project Structure

```
Thoth3/
├── 📁 context/                          # C1: System Context
│   ├── 📄 README.md                     # System context documentation
│   └── 📁 containers/                   # C2: Service Boundaries
│       ├── 📁 api/                      # Backend API Container
│       │   ├── 📄 README.md             # API container overview
│       │   ├── 📁 .cursor/rules/        # Container-specific rules
│       │   ├── 📁 components/           # C3: API Components
│       │   │   ├── 📁 auth-service/     # Authentication service
│       │   │   │   ├── 📄 README.md     # Component overview
│       │   │   │   ├── 📁 docs/         # Detailed documentation
│       │   │   │   ├── 📁 code/         # C4: Implementation
│       │   │   │   └── 📁 tests/        # Component tests
│       │   │   └── 📁 user-service/     # User management service
│       │   │       ├── 📄 README.md     # Component overview
│       │   │       ├── 📁 docs/         # Detailed documentation
│       │   │       ├── 📁 code/         # C4: Implementation
│       │   │       └── 📁 tests/        # Component tests
│       │   └── 📁 tests/                # Container integration tests
│       └── 📁 web/                      # Frontend Web Container
│           ├── 📄 README.md             # Web container overview
│           ├── 📁 .cursor/rules/        # Container-specific rules
│           ├── 📁 components/           # C3: UI Components
│           │   ├── 📁 dashboard/        # Main dashboard
│           │   │   ├── 📄 README.md     # Component overview
│           │   │   ├── 📁 docs/         # Detailed documentation
│           │   │   ├── 📁 code/         # C4: Implementation
│           │   │   └── 📁 tests/        # Component tests
│           │   └── 📁 user-list/        # User list component
│           │       ├── 📄 README.md     # Component overview
│           │       ├── 📁 docs/         # Detailed documentation
│           │       ├── 📁 code/         # C4: Implementation
│           │       └── 📁 tests/        # Component tests
│           └── 📁 tests/                # Container integration tests
├── 📁 shared/                           # Framework-agnostic utilities
│   ├── 📄 README.md                     # Shared utilities overview
│   ├── 📁 src/                          # Shared source code
│   │   └── 📁 types/                    # Shared type definitions
│   │       └── 📄 user.ts               # User type definitions
│   └── 📁 tests/                        # Shared utility tests
├── 📁 docs/                             # Project documentation
│   └── 📄 documentation-structure.md    # Documentation standards
├── 📁 .cursor/                          # Cursor IDE rules
│   ├── 📁 rules/                        # Rule definitions
│   │   └── 📄 docs-alignment.mdc        # Documentation alignment rules
│   └── 📁 templates/                    # Rule templates
├── 📄 README.md                         # This file
└── 📄 task.md                           # Setup instructions
```

### Directory Responsibilities

| Directory | Level | Responsibility | Access Rules |
|-----------|-------|----------------|--------------|
| `context/` | C1 | System context, stakeholders, external systems | READ: context/**, docs/architecture/**<br>WRITE: context/*.md, context/adr/**<br>NO-ACCESS: containers/**, code files |
| `context/containers/{container}/` | C2 | Service boundaries, interfaces, runtime concerns | READ: ./src/**, ./components/**, ../../shared/**<br>WRITE: ./src/**, ./tests/**, ./docs/**, ./README.md<br>NO-ACCESS: sibling containers |
| `context/containers/{container}/components/{component}/` | C3 | Single-responsibility modules with clear APIs | READ: ../*, ../../src/**, ../../../shared/**<br>WRITE: ./code/**, ./tests/**, ./docs/**, ./README.md<br>NO-ACCESS: imports outside container |
| `shared/` | Cross-cutting | Framework-agnostic utilities, types, constants | READ: /shared/**, /containers/** (RO)<br>WRITE: /shared/src/**, /shared/tests/**, /shared/README.md<br>NO-ACCESS: importing from containers |

---

## 🔄 Development Workflow

### 1. Planning Phase

Before any development work:

```bash
# Navigate to the appropriate level
cd context/containers/api/components/user-service

# Trigger planning workflow
"Plan this component"
```

**Expected Output:**
- 5-bullet plan (Responsibility, Interfaces, Dependencies, Artifacts, Open questions)
- Clear scope definition
- File structure proposal

### 2. Development Phase

#### For Components (C3):
```bash
# Declare public API
"Declare public API and file list"

# Implement with documentation
"Propose minimal module and tests"

# Review against standards
"Review against boundaries and DoD"
```

#### For Containers (C2):
```bash
# Plan container structure
"Plan this container"

# Propose implementation files
"Propose files for entry/routers/validation/tests"

# Draft API documentation
"Draft docs/api with error model"
```

### 3. Quality Assurance

Every change must pass:

- ✅ **Documentation Alignment**: Code matches docs
- ✅ **Test Coverage**: Unit and integration tests
- ✅ **Boundary Validation**: No unauthorized imports
- ✅ **Type Safety**: Full TypeScript coverage
- ✅ **Error Handling**: Proper error management

### 4. Documentation Updates

**Mandatory for every code change:**

```bash
# Update component documentation
"Update documentation for this component"

# Ensure alignment
"Ensure docs-code alignment"

# Validate requirements
"Validate documentation requirements"
```

---

## 🔄 Level-Specific Workflows

### Context Level (C1) Workflow

**Purpose**: Define system context, stakeholders, external systems, and constraints.

#### Planning Phase
```bash
# Navigate to context level
cd context

# Start context planning
"Plan for this folder"
```

**Expected Output:**
- Current context summary (≤6 bullets)
- Stakeholders identification
- External systems mapping
- Goals and non-goals definition
- Constraints and risks assessment

#### Information Gathering
```bash
# Ask clarifying questions
"Ask missing stakeholder/constraint questions"
```

**Key Questions:**
- Who are the primary stakeholders?
- What external systems do we integrate with?
- What are our business goals and non-goals?
- What are the main constraints (technical, business, compliance)?
- What are the top risks we need to mitigate?

#### Documentation Creation
```bash
# Propose context documentation
"Propose context doc changes as diffs"
```

**Artifacts Created:**
- `README.md` - Context summary
- `adr/YYYY-MM-DD-{slug}.md` - Architecture Decision Records
- Links to context diagrams

#### Quality Gates
- [ ] Stakeholders explicitly listed
- [ ] External systems documented
- [ ] Goals and non-goals defined
- [ ] Constraints and risks captured
- [ ] Last updated date maintained

---

### Container Level (C2) Workflow

**Purpose**: Define service boundaries, interfaces, and runtime concerns.

#### Planning Phase
```bash
# Navigate to container level
cd context/containers/api  # or web

# Plan container structure
"Plan this container"
```

**Expected Output:**
- 5-bullet plan (Responsibility, Interfaces, Dependencies, Artifacts, Open questions)
- Service boundary definition
- Interface specifications
- Runtime concerns identification

#### Interface Design
```bash
# Ask interface questions
"Ask ≤4 interface/schema questions"
```

**Key Questions:**
- What are the main API endpoints/events?
- What data schemas are needed?
- How should errors be handled?
- What validation is required?

#### Implementation Planning
```bash
# Propose implementation files
"Propose files for entry/routers/validation/tests"
```

**File Structure:**
- `src/app.ts` - Entry point
- `src/routes/` - API routes
- `src/controllers/` - Request handlers
- `src/validation/` - Schema validators
- `tests/integration/` - Integration tests
- `docs/api/` - API documentation

#### Documentation Creation
```bash
# Draft API documentation
"Draft docs/api with error model"
```

**Artifacts Created:**
- API endpoint documentation
- Error response models
- Request/response schemas
- Integration test examples

#### Quality Gates
- [ ] Responsibility and interfaces defined
- [ ] Entry skeleton implemented
- [ ] Validation at boundaries
- [ ] Integration tests written
- [ ] README and docs complete

---

### Component Level (C3) Workflow

**Purpose**: Implement single-responsibility modules with clear public APIs.

#### Planning Phase
```bash
# Navigate to component level
cd context/containers/api/components/user-service

# Plan component implementation
"Plan this component"
```

**Expected Output:**
- 5-bullet plan (Component responsibility, Interfaces, Dependencies, Implementation, Documentation)
- Public API definition
- Dependencies identification
- Implementation approach

#### API Declaration
```bash
# Declare public API
"Declare public API and file list"
```

**API Definition:**
```typescript
// Example: User Service API
interface UserService {
  createUser(userData: CreateUserData): Promise<User>;
  getUser(id: string): Promise<User | null>;
  updateUser(id: string, userData: Partial<CreateUserData>): Promise<User | null>;
  deleteUser(id: string): Promise<boolean>;
}
```

#### Implementation
```bash
# Propose implementation
"Propose minimal module and tests"
```

**File Structure:**
- `code/index.ts` - Main implementation
- `code/types.ts` - Component-specific types
- `tests/user-service.test.ts` - Unit tests
- `docs/README.md` - Component documentation
- `README.md` - Component overview

#### Testing Strategy
```bash
# Implement tests
"Add tests for success and failure paths"
```

**Test Coverage:**
- Happy path scenarios
- Error handling cases
- Edge cases and validation
- Integration with dependencies

#### Documentation
```bash
# Update component documentation
"Update documentation for this component"
```

**Documentation Requirements:**
- Public API documentation
- Usage examples
- Dependencies list
- Error handling strategies
- Last updated date

#### Quality Gates
- [ ] Component responsibility defined
- [ ] Code implementation complete
- [ ] Documentation in `docs/README.md`
- [ ] Tests implemented and passing
- [ ] Code-docs alignment verified

---

### Code Level (C4) Workflow

**Purpose**: Implement functions and classes with strong typing and comprehensive testing.

#### Implementation Planning
```bash
# Navigate to code level
cd context/containers/api/components/user-service/code

# Plan implementation details
"Propose minimal diff for this function"
```

**Expected Output:**
- Function/class specifications
- Input/output types
- Error handling approach
- Test scenarios

#### Code Implementation
```bash
# Implement with tests
"Add tests for edge cases"
```

**Implementation Standards:**
- Strong TypeScript typing
- Small, focused functions
- Clear error handling
- Comprehensive docstrings
- Print statements for debugging

#### Testing Implementation
```bash
# Add comprehensive tests
"Add tests for edge cases"
```

**Test Requirements:**
- Unit tests for all public functions
- Edge case coverage
- Error path testing
- Integration with shared types

#### Documentation Updates
```bash
# Update component documentation
"Update component README when public API changes"
```

**Documentation Updates:**
- Function signatures
- Parameter descriptions
- Return value documentation
- Usage examples
- Error scenarios

#### Quality Gates
- [ ] Types complete and explicit
- [ ] Edge cases covered in tests
- [ ] Documentation updated
- [ ] Print statement usage policy respected
- [ ] No console.log in production code

---

### Shared Level Workflow

**Purpose**: Provide framework-agnostic utilities, types, and constants.

#### Planning Phase
```bash
# Navigate to shared level
cd shared

# Confirm shared utility
"Confirm this belongs in shared"
```

**Validation Criteria:**
- No framework dependencies
- Used by multiple containers
- Pure functions/types
- Framework-agnostic

#### Implementation Planning
```bash
# Propose shared utilities
"Propose utils/types files and tests"
```

**File Structure:**
- `src/types/` - Shared type definitions
- `src/utils/` - Pure utility functions
- `src/constants/` - Application constants
- `tests/` - Unit tests for utilities

#### Implementation
```bash
# Implement shared utilities
"Implement minimal pure version first"
```

**Implementation Standards:**
- Pure functions only
- No side effects
- Comprehensive TypeScript typing
- Framework-agnostic design

#### Testing
```bash
# Add comprehensive tests
"Add unit tests for utilities"
```

**Test Requirements:**
- Unit tests for all utilities
- Type validation tests
- Edge case coverage
- Performance considerations

#### Quality Gates
- [ ] Fully typed exports
- [ ] Tests cover core scenarios
- [ ] README usage examples
- [ ] No container imports
- [ ] Framework-agnostic design

---

## 🎯 How to Use This System

### Getting Started with Rules

This project uses a comprehensive rule-based system that guides development at every architectural level. Here's how to effectively use it:

#### 1. Understanding the Rule Hierarchy

```
Root Rules (Global)
    ↓
Context Rules (C1)
    ↓
Container Rules (C2)
    ↓
Component Rules (C3)
    ↓
Code Rules (C4)
```

**Key Principle**: Closest rules win. Rules at the component level override container rules, which override context rules.

#### 2. Working with Cursor Rules

The system uses `.cursor/rules/*.mdc` files to enforce development standards:

```bash
# View active rules
ls -la .cursor/rules/

# Check rule status
"List active standards"
```

**Rule Types:**
- **Always Apply**: Automatically enforced (like docs-alignment.mdc)
- **Manual Import**: Imported when needed (like folder-structure-rule.mdc)
- **Glob-Specific**: Apply to specific file patterns

#### 3. Using Rule Prompts

Each level has specific prompts that trigger the appropriate workflow:

```bash
# Context Level (C1)
"Plan for this folder"                    # Start context planning
"Ask missing stakeholder/constraint questions"  # Gather information
"Propose context doc changes as diffs"    # Create documentation

# Container Level (C2)
"Plan this container"                     # Plan container structure
"Propose files for entry/routers/validation/tests"  # Plan implementation
"Draft docs/api with error model"        # Create API docs

# Component Level (C3)
"Plan this component"                     # Plan component
"Declare public API and file list"       # Define interface
"Propose minimal module and tests"       # Implement
"Review against boundaries and DoD"      # Quality check

# Code Level (C4)
"Propose minimal diff for this function" # Plan implementation
"Add tests for edge cases"               # Add comprehensive tests
"Update component README when public API changes"  # Update docs
```

### Practical Usage Examples

#### Example 1: Creating a New Component

```bash
# 1. Navigate to the component directory
cd context/containers/api/components

# 2. Create new component directory
mkdir new-service
cd new-service

# 3. Trigger planning workflow
"Plan this component"

# Expected output:
# - 5-bullet plan (Responsibility, Interfaces, Dependencies, Implementation, Documentation)
# - Clear scope definition
# - File structure proposal

# 4. Declare public API
"Declare public API and file list"

# 5. Implement with documentation
"Propose minimal module and tests"

# 6. Review against standards
"Review against boundaries and DoD"
```

#### Example 2: Updating Existing Documentation

```bash
# 1. Navigate to component
cd context/containers/api/components/user-service

# 2. Update documentation
"Update documentation for this component"

# 3. Ensure alignment
"Ensure docs-code alignment"

# 4. Validate requirements
"Validate documentation requirements"
```

#### Example 3: Planning a New Container

```bash
# 1. Navigate to containers directory
cd context/containers

# 2. Create new container
mkdir new-container
cd new-container

# 3. Plan container structure
"Plan this container"

# Expected output:
# - 5-bullet plan (Responsibility, Interfaces, Dependencies, Artifacts, Open questions)
# - Service boundary definition
# - Interface specifications

# 4. Ask clarifying questions
"Ask ≤4 interface/schema questions"

# 5. Propose implementation
"Propose files for entry/routers/validation/tests"
```

### Rule Enforcement in Practice

#### Automatic Enforcement

The system automatically enforces:

```bash
# Documentation alignment
- ❌ BLOCK: Code changes without documentation updates
- ❌ BLOCK: Documentation that doesn't match code
- ❌ BLOCK: Missing docs/README.md files

# Boundary violations
- ❌ BLOCK: Cross-container imports
- ❌ BLOCK: Unauthorized access to restricted directories
- ❌ BLOCK: Framework-specific code in shared utilities

# Quality gates
- ✅ REQUIRE: Last updated date in all documentation
- ✅ REQUIRE: Interface documentation for all public APIs
- ✅ REQUIRE: Tests for all public functions
```

#### Manual Validation

Use these commands to validate your work:

```bash
# Check rule compliance
npm run validate-rules

# Verify documentation alignment
npm run validate-docs

# Test boundary compliance
npm run test-boundaries

# Run quality gates
npm run quality-check
```

### Best Practices

#### 1. Always Start with Planning

```bash
# Never start coding without planning
"Plan for this folder"  # or appropriate level prompt
```

#### 2. Follow the Workflow

Each level has a specific workflow. Don't skip steps:

```bash
# Context: Plan → Ask → Build → Review
# Container: Plan → Ask → Propose → Implement → Review
# Component: Plan → Declare → Implement → Test → Document → Review
# Code: Plan → Implement → Test → Document → Review
```

#### 3. Use the Right Prompts

Match the prompt to your current task:

```bash
# For planning: "Plan for this folder"
# For questions: "Ask missing stakeholder/constraint questions"
# For implementation: "Propose minimal module and tests"
# For review: "Review against boundaries and DoD"
```

#### 4. Respect Boundaries

Each level has specific access rules:

```bash
# Context (C1): Only documentation, no code
# Container (C2): No sibling container access
# Component (C3): No cross-container imports
# Shared: No container imports, framework-agnostic only
```

#### 5. Maintain Documentation Alignment

```bash
# Every code change requires documentation update
"Update documentation for this component"
"Ensure docs-code alignment"
"Validate documentation requirements"
```

### Troubleshooting Rule Issues

#### Common Rule Violations

1. **Documentation Alignment Error**
   ```bash
   # Solution
   "Update documentation for this component"
   "Ensure docs-code alignment"
   ```

2. **Boundary Violation**
   ```bash
   # Check import paths
   # Use shared utilities instead
   # Create proper interfaces
   ```

3. **Missing Quality Gates**
   ```bash
   # Run validation
   npm run validate-rules
   npm run validate-docs
   ```

#### Getting Help

```bash
# Check existing documentation
"List active standards"

# Get guidance
"Ask missing stakeholder/constraint questions"

# Review against standards
"Review against boundaries and DoD"
```

### Advanced Usage

#### Custom Rule Creation

```bash
# 1. Create rule file
touch .cursor/rules/custom-rule.mdc

# 2. Define rule structure
---
globs: ["**/*.ts"]
alwaysApply: false
manualImport: true
---

# Your custom rule content
```

#### Rule Templates

Use existing templates for consistency:

```bash
# Component template
cp .cursor/templates/component-docs-template.md docs/README.md

# Container template
cp .cursor/templates/container-docs-template.md docs/README.md
```

#### Batch Operations

```bash
# Validate all components
find context/containers -name "components" -type d | xargs -I {} sh -c 'cd {} && npm run validate-docs'

# Update all documentation dates
find . -name "README.md" -exec sed -i 's/Last updated: .*/Last updated: 2024-12-19/' {} \;
```

### Integration with Development Tools

#### VS Code / Cursor Integration

```json
// .vscode/settings.json
{
  "cursor.rules.enabled": true,
  "cursor.rules.autoApply": true,
  "cursor.rules.validateOnSave": true
}
```

#### Git Hooks

```bash
# .git/hooks/pre-commit
#!/bin/sh
npm run validate-rules
npm run validate-docs
npm run test-boundaries
```

#### CI/CD Integration

```yaml
# .github/workflows/quality.yml
- name: Validate Rules
  run: npm run validate-rules

- name: Validate Documentation
  run: npm run validate-docs

- name: Test Boundaries
  run: npm run test-boundaries
```

---

## 📋 Rules & Standards

### Global Rules

Located in `.cursor/rules/docs-alignment.mdc`:

```markdown
# === DOCUMENTATION ALIGNMENT RULE ===

## MANDATORY REQUIREMENTS
Every component and container MUST have:

### 1. Documentation Structure
- `docs/README.md` - Component/container documentation
- `README.md` - Overview and quick reference
- Documentation must be current (last updated date)

### 2. Code-Documentation Alignment
- All public interfaces documented in `docs/README.md`
- Code comments must match documentation
- When code changes, documentation MUST be updated
- Documentation changes must be reflected in code

### 3. Quality Gates
- ❌ **BLOCK**: Code changes without documentation updates
- ❌ **BLOCK**: Documentation that doesn't match code
- ❌ **BLOCK**: Missing `docs/README.md` files
- ✅ **REQUIRE**: Last updated date in all documentation
- ✅ **REQUIRE**: Interface documentation for all public APIs
```

### Level-Specific Rules

#### Context Level (C1)
- **Scope**: Stakeholders, external systems, goals, constraints
- **Artifacts**: README.md, ADR stubs, context diagrams
- **Boundaries**: No APIs or implementation details

#### Container Level (C2)
- **Scope**: Service boundaries, interfaces, runtime concerns
- **Artifacts**: Entry points, routers, validation, integration tests
- **Boundaries**: No sibling container imports

#### Component Level (C3)
- **Scope**: Single responsibility, clear public API
- **Artifacts**: Implementation, unit tests, documentation
- **Boundaries**: No cross-container imports

#### Shared Level
- **Scope**: Framework-agnostic utilities and types
- **Artifacts**: Utils, types, adapters with tests
- **Boundaries**: No container imports

### Logging Standards

**Use print statements for debugging; avoid console.log in production**

```typescript
// ✅ Correct
print("Debug: User created with ID:", userId);

// ❌ Incorrect
console.log("Debug: User created with ID:", userId);
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Cursor IDE (recommended)
- Git

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd thoth3

# Install dependencies
npm install

# Verify structure
npm run validate-structure
```

### Development Setup

```bash
# Start development servers
npm run dev:api    # API container
npm run dev:web    # Web container

# Run tests
npm run test       # All tests
npm run test:unit  # Unit tests only
npm run test:integration  # Integration tests only

# Validate documentation
npm run validate-docs
```

### First Development Session

1. **Choose your level**:
   ```bash
   # For new components
   cd context/containers/api/components
   
   # For new containers
   cd context/containers
   
   # For system context updates
   cd context
   ```

2. **Follow the workflow**:
   ```bash
   # Plan your work
   "Plan for this folder"
   
   # Ask clarifying questions
   "Ask missing stakeholder/constraint questions"
   
   # Propose changes
   "Propose context doc changes as diffs"
   ```

3. **Implement with quality gates**:
   - Write code with tests
   - Update documentation
   - Validate boundaries
   - Review against DoD

---

## 🏗️ Container Details

### API Container (`context/containers/api/`)

**Responsibilities:**
- Handle HTTP requests and responses
- Provide REST API endpoints
- Manage business logic
- Coordinate between components

**Interfaces:**
- **REST API**: HTTP endpoints for client communication
- **Health Check**: `/health` endpoint for monitoring
- **Error Handling**: Standardized error response format

**Tech Stack:**
- **Runtime**: Node.js
- **Framework**: Express.js
- **Validation**: Zod
- **Testing**: Jest

**Components:**
- `auth-service`: Authentication and authorization
- `user-service`: User management operations

### Web Container (`context/containers/web/`)

**Responsibilities:**
- Serve user interface
- Handle client-side routing
- Manage user interactions
- Communicate with API container

**Interfaces:**
- **Web Server**: Serves HTML, CSS, JS files
- **Client API**: HTTP requests to API container
- **Static Assets**: Images, fonts, stylesheets

**Tech Stack:**
- **Frontend**: React/Next.js
- **Styling**: CSS Modules or Tailwind
- **Build Tool**: Vite or Webpack
- **Testing**: Jest + React Testing Library

**Components:**
- `dashboard`: Main application dashboard
- `user-list`: Display and manage user lists

---

## 🧩 Component Details

### API Components

#### Auth Service (`context/containers/api/components/auth-service/`)

**Status**: 🟡 In Development
- **Documentation**: ✅ Complete
- **Implementation**: 🟡 Partial
- **Tests**: ❌ Pending

**Responsibilities:**
- User authentication
- Session management
- Authorization checks

#### User Service (`context/containers/api/components/user-service/`)

**Status**: 🟡 In Development
- **Documentation**: ✅ Complete and aligned
- **Implementation**: 🟡 Partial
- **Tests**: ❌ Pending

**Public API:**
```typescript
// User Service Interface
interface UserService {
  createUser(userData: CreateUserData): Promise<User>;
  getUser(id: string): Promise<User | null>;
  updateUser(id: string, userData: Partial<CreateUserData>): Promise<User | null>;
  deleteUser(id: string): Promise<boolean>;
}
```

**Dependencies:**
- Shared types from `../../../../shared/src/types/user.ts`
- Database layer (implementation pending)

### Web Components

#### Dashboard (`context/containers/web/components/dashboard/`)

**Status**: 🟡 In Development
- **Documentation**: ✅ Complete
- **Implementation**: ❌ Pending
- **Tests**: ❌ Pending

**Responsibilities:**
- Display user dashboard
- Handle dashboard interactions
- Manage dashboard state

#### User List (`context/containers/web/components/user-list/`)

**Status**: 🟡 In Development
- **Documentation**: ✅ Complete
- **Implementation**: ❌ Pending
- **Tests**: ❌ Pending

**Responsibilities:**
- Display user lists
- Handle user interactions
- Manage list state

---

## ✅ Quality Gates

### Pre-Development Checklist

Before starting any development work:

- [ ] Does `docs/README.md` exist?
- [ ] Are all interfaces documented?
- [ ] Does documentation match current code?
- [ ] Is last updated date current?
- [ ] Are dependencies clearly defined?
- [ ] Are boundaries respected?

### Post-Development Checklist

After completing development work:

- [ ] Is documentation updated to reflect changes?
- [ ] Are new interfaces documented?
- [ ] Is last updated date updated?
- [ ] Are tests implemented and passing?
- [ ] Are boundaries still respected?
- [ ] Is error handling implemented?
- [ ] Are print statements used for debugging?

### Definition of Done (DoD)

#### For Components (C3):
- [ ] Component responsibility defined
- [ ] Code implementation complete
- [ ] Documentation in `docs/README.md`
- [ ] Tests implemented
- [ ] Code-docs alignment verified
- [ ] Public API fully typed
- [ ] Error handling documented

#### For Containers (C2):
- [ ] Responsibility & interfaces defined
- [ ] Entry skeleton implemented
- [ ] Validation at edges
- [ ] Integration tests
- [ ] README/docs complete
- [ ] Error model documented
- [ ] Runtime concerns addressed

---

## 🔧 Troubleshooting

### Common Issues

#### 1. Documentation Alignment Errors

**Error**: "Documentation doesn't match code"
**Solution**:
```bash
# Update documentation
"Update documentation for this component"

# Ensure alignment
"Ensure docs-code alignment"
```

#### 2. Boundary Violations

**Error**: "Import outside container boundaries"
**Solution**:
- Check import paths
- Use shared utilities instead
- Create proper interfaces

#### 3. Missing Documentation

**Error**: "Missing docs/README.md"
**Solution**:
```bash
# Create documentation structure
"Propose files for entry/routers/validation/tests"

# Use templates from .cursor/templates/
```

#### 4. Test Failures

**Error**: "Tests not passing"
**Solution**:
- Ensure tests cover public API
- Check test boundaries
- Validate test data

### Debugging Guidelines

1. **Use print statements** (not console.log):
   ```typescript
   print("Debug: Processing user:", userId);
   ```

2. **Check rule violations**:
   ```bash
   npm run validate-rules
   ```

3. **Verify documentation**:
   ```bash
   npm run validate-docs
   ```

4. **Test boundaries**:
   ```bash
   npm run test-boundaries
   ```

---

## 🤝 Contributing

### Development Process

1. **Plan your work**:
   ```bash
   "Plan for this folder"
   ```

2. **Follow the workflow**:
   - Ask clarifying questions
   - Propose file structure
   - Implement with tests
   - Update documentation

3. **Validate quality**:
   - Run all quality gates
   - Ensure documentation alignment
   - Verify boundary compliance

### Code Standards

- **TypeScript**: Strict mode enabled
- **Testing**: Jest with comprehensive coverage
- **Documentation**: Markdown with last updated dates
- **Logging**: Print statements for debugging
- **Architecture**: C4 model compliance

### Pull Request Process

1. **Pre-submission checklist**:
   - [ ] All quality gates passed
   - [ ] Documentation updated
   - [ ] Tests implemented
   - [ ] Boundaries respected

2. **Review criteria**:
   - Architecture compliance
   - Documentation alignment
   - Test coverage
   - Code quality

3. **Merge requirements**:
   - All checks passing
   - Documentation current
   - No boundary violations

---

## 📚 Additional Resources

### Documentation

- [C4 Model Documentation](docs/architecture/c4/README.md)
- [Documentation Structure](docs/documentation-structure.md)
- [Setup Instructions](task.md)

### Rules and Templates

- [Documentation Alignment Rules](.cursor/rules/docs-alignment.mdc)
- [Component Templates](.cursor/templates/)
- [Folder Structure Rules](.cursor/templates/folder-structure-rule.mdc)

### Container Documentation

- [API Container](context/containers/api/README.md)
- [Web Container](context/containers/web/README.md)
- [System Context](context/README.md)

### Component Documentation

- [User Service](context/containers/api/components/user-service/docs/README.md)
- [Auth Service](context/containers/api/components/auth-service/docs/README.md)
- [Dashboard](context/containers/web/components/dashboard/docs/README.md)
- [User List](context/containers/web/components/user-list/docs/README.md)

---

## 📞 Support

### Getting Help

1. **Check existing documentation** first
2. **Use the rule prompts** for guidance
3. **Follow the escalation paths** in rules
4. **Validate against DoD checklists**

### Common Prompts

```bash
# Planning
"Plan for this folder"
"Ask missing stakeholder/constraint questions"

# Development
"Plan this component"
"Declare public API and file list"
"Propose minimal module and tests"

# Documentation
"Update documentation for this component"
"Ensure docs-code alignment"
"Validate documentation requirements"

# Review
"Review against boundaries and DoD"
"Propose context doc changes as diffs"
```

---

**Last Updated**: 2024-12-19  
**Version**: 1.0.0  
**Architecture**: C4 Model with Rule Enforcement  
**Status**: Active Development
