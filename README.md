# Cursor AI-Paired Development Starter Package

This starter package bootstraps new projects with practices for AI Augmented Code Pairing; documented as cursor rules, commands, and configs that can be used to tune the Cursor IDE.

## Overview

**## AI Augmented Code Pairing Principles ##**
 are guidelines that define how to effectively work with AI in your development workflow. They help structure your approach to get better results from AI assistance by establishing patterns for planning, iteration, tool usage, and collaboration. The principles are described in [`.cursor/rules/development-approach.mdc`](.cursor/rules/development-approach.mdc)

Place this in your `.cursor/rules/` folder for your project

**## Commands and Rules ##** Cursor commands are `.md` files in your project `.cursor/commands/` folder that define repeatable, executable actions you instruct AI to execute. Cursor rules are (`.mdc`) files in `.cursor/rules/` that profive your AI with  patterns, constraints, conventions, and how to interact with tools. Rules let youyou customize your agents behavior to match your workflow - defining code style, testing approaches, API usage patterns, and development practices. Rules files use markdown with a YAML frontmatter header to control when they apply

Each folder below contains a set of rules, commands and optionally some MCP configs to enable a specific capability. 

- place commands (`.md`) in `<project-root>/.cursor/commands/` folder
- place rules (`.mdc`) in `<project-root>/.cursor/rules/` folder
- merge MCP server configurations into `<project-root>/.cursor/mcp.json`.


**## automated-command-generation ##**
Contains rules and actions that direct the AI to create commands when it detects repetitive work patterns, generating both the command file (`.md`) and supporting executable code (`.mjs`) to  perform truly repetitive work. Executable code gets deployed to a commands folder in your project while command files go into `project root/.cursor/commands/`. 

**## test-driven-development ##**
Contains rules, commands, and test configurations for testing workflows. Rules define testing patterns (BDD structure, test organization), commands automate test execution and debugging, and configs provide Jest and Playwright setup. MCP configs exist to enable AI tools like Chrome DevTools MCP and Claude Debugs for browser testing and test analysis. 

Place command files (`.md`) and rules (`.mdc`) in `testing/` folder, executable code (`.mjs`) and test configs in `testing/` folder or project root.

**## code ##**
Contains rules for code analysis and development guidance. Rules guide AI to read file documentation before analysis, and use **In-Memoria** ([GitHub](https://github.com/pi22by7/In-Memoria)) MCP for pattern learning, semantic search, and architectural intelligence. In-Memoria is a Persistent Intelligence Infrastructure that helps AI learn from your codebase patterns and guide development decisions through knowledge storage and retrieval.

Place rules (`.mdc`) in `.cursor/rules/` folder. MCP configs merge into `.cursor/mcp.json`.
