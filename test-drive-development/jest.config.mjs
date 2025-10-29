export default {
  rootDir: ".",
  testMatch: [
    "**/systems/mutants-and-masterminds-3e/module/helpers/attacks/**/*.test.mjs",
    "**/modules/mm3e-better-attacks/scripts/**/*.jest.test.mjs",
    "**/modules/mm3e-better-attacks/scripts/attack.test.mjs",
    "**/modules/mm3e-better-attacks/scripts/attack.test.new.mjs"
  ],
  testPathIgnorePatterns: [
    "/node_modules/",
    "\\.playwright\\.test\\.mjs$",
    "better-attacks\\.test\\.mjs$",
    "debug-hover\\.test\\.mjs$",
    "manual-hover-demo\\.test\\.mjs$"
  ],
  moduleFileExtensions: [
    "mjs",
    "js"
  ],
  transform: {},
  testEnvironment: "node",
  moduleNameMapper: {
    "^(\\.{1,2}/.*)\\.js$": "$1"
  },
  watchman: false,
  watchPathIgnorePatterns: [
    "node_modules/",
    "assets/",
    "styles/",
    "templates/"
  ]
};

