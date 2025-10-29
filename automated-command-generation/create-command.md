## Command: create-command [command_name] [domain]

Creates a Cursor command and its supporting code function.

**Args:**
- `command_name` (required) - Name of the command (without extension). Filename becomes the Cursor command name.
- `domain` (optional) - Domain folder name (ex: "testing", "development approach"). Defaults to determining from context.

**Usage:**
```bash
create-command jest-debug testing
create-command playwright-debug testing
```

**What it creates:**
1. **Cursor command file** - `[domain]/[command_name].md` markdown file containing:
   - `## Command: [name] [args]` - Command header with name and parameters
   - Description of what the command does
   - **Args:** section listing all parameters with descriptions
   - **Usage:** section showing how to invoke the command (usually `node commands/[name].mjs`)
   - **Examples:** concrete usage examples
   - **Features:** key capabilities of the command
   - **Related Rules:** links to relevant rules files
   - **Integration:** how it works with config files, MCP tools, etc.

2. **Command function code** - `commands/[command_name].mjs` or `[domain]/[command_name].mjs` executable script that actually runs the command

**Placement:**
- **Command files** (`.md`): Domain folder (ex: `testing/jest-debug.md` = Cursor command `jest-debug`)
- **Code functions** (`.mjs`): 
  - Global utilities → `commands/[name].mjs`
  - Domain-specific → `[domain]/[name].mjs`

**Function code structure:**
- ES6+ module (`.mjs`)
- Main function handling `process.argv`
- Console output for success/failure
- Error handling

**Related Rules:**
- `development approach/command-automation.mdc` - Guidelines for building command functions

**Examples:**
- `create-command jest-debug testing` → `testing/jest-debug.md` + `testing/jest-debug.mjs`
- `create-command playwright-debug testing` → `testing/playwright-debug.md` + `testing/playwright-debug.mjs`
- `create-command attack-full foundry` → `foundry/attack-full.md` + `foundry/attack-full.mjs`

