#!/usr/bin/env python3
"""
Mamba test runner in debug mode with detailed output for rapid debugging.
Usage: python mamba-debug.py [test_pattern]
"""

import sys
import subprocess
import os

def main():
    test_pattern = sys.argv[1] if len(sys.argv) > 1 else ''
    
    print('🐛 Starting Mamba in debug mode...')
    print(f'   Test pattern: {test_pattern or "all tests"}')
    
    # Run mamba with verbose output
    args = ['python', '-m', 'mamba']
    
    if test_pattern:
        args.extend(['--pattern', test_pattern])
    
    # Add verbose flag if mamba supports it
    args.append('--verbose')
    
    try:
        result = subprocess.run(args, cwd=os.getcwd())
        
        if result.returncode != 0:
            print('\n❌ Tests failed with exit code:', result.returncode)
            print('\n📝 Debug Instructions:')
            print('   1. Check the test output above for failed assertions')
            print('   2. Look for error messages and stack traces')
            print('   3. Use Claude to analyze the stack trace and variables')
            print('   4. Add print statements to trace execution')
            print(f'   5. Re-run specific test: python mamba-debug.py "{test_pattern}"')
            print('   6. Run all tests: python mamba-debug.py')
        else:
            print('\n✅ All tests passed!')
        
        sys.exit(result.returncode)
    except Exception as error:
        print(f'Error: {error}')
        sys.exit(1)

if __name__ == '__main__':
    main()

