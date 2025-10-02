# Folder Structure Setup Guide

## Quick Setup Commands

### For a New Component
```bash
# Create component structure
mkdir -p context/containers/{container}/components/{component}/{docs,code,tests}

# Copy template files
cp .cursor/templates/component-docs-template.md context/containers/{container}/components/{component}/docs/README.md
cp .cursor/templates/folder-structure-rule.mdc context/containers/{container}/components/{component}/cursor.rules
```

### For a New Container
```bash
# Create container structure  
mkdir -p context/containers/{container}/{src,docs,tests/integration,components}

# Copy template files
cp .cursor/templates/container-docs-template.md context/containers/{container}/docs/README.md
cp .cursor/templates/folder-structure-rule.mdc context/containers/{container}/cursor.rules
```

## Manual Setup Steps

### 1. Component Setup
1. Create folder: `context/containers/{container}/components/{component}/`
2. Create subfolders: `docs/`, `code/`, `tests/`
3. Copy `component-docs-template.md` → `docs/README.md`
4. Create `cursor.rules` with component rules
5. Create `README.md` with component overview
6. Create entry file in `code/` (e.g., `index.ts`)
7. Create test file in `tests/` (e.g., `{component}.test.ts`)

### 2. Container Setup
1. Create folder: `context/containers/{container}/`
2. Create subfolders: `src/`, `docs/`, `tests/integration/`, `components/`
3. Copy `container-docs-template.md` → `docs/README.md`
4. Create `cursor.rules` with container rules
5. Create `README.md` with container overview
6. Create entry file in `src/` (e.g., `index.ts`)
7. Create integration test file in `tests/integration/`

## Template Customization

### Component Documentation Template
- Replace `{Component Name}` with actual name
- Replace `{Brief description...}` with actual description
- Fill in responsibilities, interfaces, dependencies
- Add API endpoints if applicable
- Include state management for UI components
- Document error handling approach
- Add testing strategy
- Update last modified date

### Container Documentation Template
- Replace `{Container Name}` with actual name
- Replace `{Container purpose...}` with actual purpose
- Fill in responsibilities and interfaces
- Document HTTP/RPC/Event interfaces
- List all dependencies
- Include components within the container
- Document runtime concerns
- Add integration points
- Include configuration options
- Update last modified date

## Validation Checklist

After setup, verify:
- [ ] All required folders exist
- [ ] Template files are copied and customized
- [ ] cursor.rules file contains appropriate rules
- [ ] README.md files are created and populated
- [ ] Entry files are scaffolded
- [ ] Test files are created
- [ ] Documentation matches the actual implementation
- [ ] Last updated dates are current

## Common Patterns

### API Component
```
code/
├── index.ts          # Main export
├── routes.ts         # API routes
├── validation.ts     # Input validation
└── types.ts          # Component-specific types
```

### UI Component
```
code/
├── index.tsx         # Main component
├── styles.css        # Component styles
├── types.ts          # Component props/types
└── hooks.ts          # Custom hooks
```

### Service Component
```
code/
├── index.ts          # Main service
├── client.ts         # External API client
├── types.ts          # Service types
└── utils.ts          # Helper functions
```

---
*Use this guide when setting up new components or containers*
