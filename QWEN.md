# LLM Chat Project Documentation

## Project Overview

This is an LLM Chat project that uses a specification-driven development approach with a focus on structured task management and constitutional governance. The project includes:

- A frontend application built with Next.js (as indicated by the `/frontend/.next` directory)
- A specification system in the `.specify` directory with templates and memory files
- A configuration system in the `.qwen` directory with command definitions
- A constitution-based governance model for development practices

## Architecture

- **Frontend**: Next.js-based web application located in the `frontend/` directory
- **Specification System**: `.specify/` directory contains templates, memory files, and scripts for project governance
- **Configuration**: `.qwen/` directory contains TOML command definitions for project operations
- **Governance**: Constitution-based development principles in `.specify/memory/constitution.md`

## Project Structure

```
.
├── .qwen/                    # Qwen configuration and command definitions
│   └── commands/             # TOML files for various project commands
├── .specify/                 # Specification and task management system
│   ├── memory/               # Persistent memory files (constitution.md)
│   ├── scripts/              # Project automation scripts
│   └── templates/            # Template files for specs, plans, tasks
└── frontend/                 # Next.js frontend application
    └── .next/                # Next.js build artifacts
```

## Key Features

1. **Constitution-Based Governance**: The project uses a constitution file (`.specify/memory/constitution.md`) that defines core development principles and practices.

2. **Template-Driven Development**: The `.specify/templates/` directory contains templates for agents, checklists, plans, specs, and tasks.

3. **Command System**: The `.qwen/commands/` directory contains TOML files that define various project operations related to analysis, planning, implementation, etc.

## Development Conventions

Based on the constitution template, the project likely follows:

1. **Library-First Approach**: Features start as standalone libraries
2. **CLI Interface**: Functionality exposed via command-line interfaces
3. **Test-First Methodology**: Strict TDD (Test-Driven Development) practices
4. **Integration Testing**: Focused on contract changes and inter-service communication
5. **Observability**: Structured logging and debuggability requirements

## Building and Running

**Frontend:**
- Since this is a Next.js application, typical commands would include:
  - `cd frontend && npm install` (or `yarn install`) to install dependencies
  - `cd frontend && npm run dev` to start the development server
  - `cd frontend && npm run build` to build the application
  - `cd frontend && npm start` to start the production server

**Specification System:**
- The project uses the configuration files in `.qwen/commands/` for various operations
- Commands are defined as TOML files that can be executed to manage the project lifecycle

## Missing Information

This project appears to be in development or setup phase, as there are no visible source files (`.js`, `.ts`, `.py`, etc.) outside of build artifacts in the `.next` directory. The actual application source code might be in a different location or yet to be developed.

To fully understand the application's functionality, the following files would be useful:
- A README.md file with project details
- Source files in the frontend directory (e.g., pages, components)
- package.json in the frontend directory for dependency information
- Any backend code if it exists

## Command Definitions

The `.qwen/commands/` directory contains the following operation types:
- analyze: Analysis operations
- checklist: Checklist management
- clarify: Clarification operations
- constitution: Constitution management
- implement: Implementation operations
- plan: Planning operations
- specify: Specification operations
- tasks: Task management
