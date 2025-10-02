# Documentation Structure & Rules

## Overview
This document outlines the documentation requirements and structure for all components and containers in the project.

## Documentation Structure

### Containers
Each container must have:
- `README.md` - Container overview and quick reference
- `docs/` folder with detailed documentation

### Components
Each component must have:
- `README.md` - Component overview and quick reference  
- `docs/README.md` - Detailed component documentation
- `code/` folder with implementation
- `tests/` folder with test files

## Current Documentation Status

### ✅ API Container
- **Location**: `context/containers/api/`
- **Status**: Has README.md
- **Components**:
  - ✅ **auth-service**: Has docs/README.md
  - ✅ **user-service**: Has docs/README.md (aligned with code)

### ✅ Web Container  
- **Location**: `context/containers/web/`
- **Status**: Has README.md
- **Components**:
  - ✅ **dashboard**: Has docs/README.md
  - ✅ **user-list**: Has docs/README.md

## Rules & Enforcement

### 1. Documentation Alignment Rule
- **File**: `.cursor/rules/docs-alignment.mdc`
- **Scope**: All components and containers
- **Requirements**:
  - Every component/container must have `docs/README.md`
  - Documentation must match current code
  - Last updated date must be maintained
  - All public interfaces must be documented

### 2. Component Rules
- **API Components**: `context/containers/api/components/.cursor/rules/component.mdc`
- **Web Components**: `context/containers/web/components/.cursor/rules/component.mdc`
- **Requirements**:
  - Component-specific documentation standards
  - Code-docs alignment enforcement
  - Testing requirements

### 3. Container Rules
- **Web Container**: `context/containers/web/.cursor/rules/container.mdc`
- **Requirements**:
  - Container-level documentation standards
  - Interface documentation
  - Integration requirements

## Templates

### Component Documentation Template
- **File**: `.cursor/templates/component-docs-template.md`
- **Usage**: Copy and customize for new components

### Container Documentation Template  
- **File**: `.cursor/templates/container-docs-template.md`
- **Usage**: Copy and customize for new containers

### Folder Structure Creation Rule
- **File**: `.cursor/templates/folder-structure-rule.mdc`
- **Usage**: Manual import rule for creating complete folder structures with all required files

### Setup Structure Guide
- **File**: `.cursor/templates/setup-structure.md`
- **Usage**: Step-by-step guide for setting up new components and containers

## Quality Gates

### Before Code Changes
- [ ] Does `docs/README.md` exist?
- [ ] Are all interfaces documented?
- [ ] Does documentation match current code?
- [ ] Is last updated date current?

### After Code Changes
- [ ] Is documentation updated to reflect changes?
- [ ] Are new interfaces documented?
- [ ] Is last updated date updated?

## Standards

### Documentation Format
- Use Markdown format
- Include last updated date
- Document all public interfaces
- Include dependencies and error handling
- Use print statements for debugging (not console.log)

### Code-Documentation Sync
- Documentation must be updated when code changes
- All public APIs must be documented
- Implementation notes should be included
- Error handling strategies must be documented

---
*Last updated: 2024-12-19*
