## Command: dev-jest-test [test_pattern]
Runs Jest tests in debug mode with detailed output for rapid debugging and iteration.

**Args:** 
- `test_pattern` (optional) - Test name pattern to match. If omitted, runs all tests.

**Usage:**
```bash
node commands/jest-debug.mjs [test_pattern]
```

**Examples:**
- `node commands/jest-debug.mjs` - Run all tests
- `node commands/jest-debug.mjs "should render attack button"` - Run tests matching pattern
- `node commands/jest-debug.mjs "attack.test.mjs"` - Run specific test file

**Features:**
- Verbose output showing all test details
- No coverage collection for faster runs
- Detects open handles that might prevent clean exit
- Provides debug instructions on failure
- Supports pattern matching to run specific tests

**On Test Failure:**
1. Check the test output above for failed assertions
2. Look for error messages and stack traces
3. Use Claude to analyze the stack trace and variables
4. Add console.log to trace execution in source code
5. Re-run specific failing tests with pattern matching

**Best Practices:**
- Use specific test patterns to focus on failing tests
- Leverage Claude Debugs MCP for analyzing test results
- Add temporary console.logs to trace execution flow
- Re-run with narrowed patterns to isolate issues

**Related Rules:**
- `.cursor/rules/testing-approach.mdc` - BDD testing structure and patterns for writing tests
- `.cursor/rules/code-analysis.mdc` - Always read file documentation before writing tests
- `.cursor/rules/testing-infrastructure.mdc` - Testing tool usage and Chrome DevTools MCP integration

**Integration:**
- Works with `jest.config.mjs` for test configuration
- Compatible with Jest ES modules (`--experimental-vm-modules`)
- Output suitable for AI analysis via Claude Debugs MCP
- Tests should follow patterns defined in testing rules files
