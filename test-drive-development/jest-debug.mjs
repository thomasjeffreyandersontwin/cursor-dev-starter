import { spawn } from 'child_process';

async function main() {
  const testPattern = process.argv[2] || '';
  
  console.log('🐛 Starting Jest in debug mode...');
  console.log(`   Test pattern: ${testPattern || 'all tests'}`);
  
  // Run Jest with verbose output and no coverage
  const args = [
    '--experimental-vm-modules',
    'node_modules/jest/bin/jest.js',
    '--verbose',
    '--no-coverage',
    '--detectOpenHandles'
  ];
  
  if (testPattern) {
    args.push('--testNamePattern', testPattern);
  }
  
  const jest = spawn('node', args, {
    stdio: 'inherit',
    shell: true
  });
  
  jest.on('exit', (code) => {
    if (code !== 0) {
      console.log('\n❌ Tests failed with exit code:', code);
      console.log('\n📝 Debug Instructions:');
      console.log('   1. Check the test output above for failed assertions');
      console.log('   2. Look for error messages and stack traces');
      console.log('   3. Use Claude to analyze the stack trace and variables');
      console.log('   4. Add console.log statements to trace execution');
      console.log('   5. Re-run specific test: node commands/jest-debug.mjs "test name"');
      console.log('   6. Run all tests: node commands/jest-debug.mjs');
    } else {
      console.log('\n✅ All tests passed!');
    }
    process.exit(code);
  });
}

main().catch(error => {
  console.error('Error:', error);
  process.exit(1);
});



