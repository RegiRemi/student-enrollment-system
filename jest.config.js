/** @type {import('jest').Config} */

const { createDefaultPreset } = require("ts-jest");

const tsJestPreset = createDefaultPreset();

module.exports = {
  testEnvironment: "node",

  transform: {
    ...tsJestPreset.transform,
  },


  testMatch: [
    "**/*.test.ts"
  ],

  moduleFileExtensions: [
    "ts",
    "js",
    "json"
  ],

  clearMocks: true,
  coveragePathIgnorePatterns: [
    "/node_modules/",
    "/dist/"
  ],
  setupFilesAfterEnv: [
    "./test/e2e/setup.ts"
  ],
};