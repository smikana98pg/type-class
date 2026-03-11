export default {
  preset: "ts-jest",
  testEnvironment: "jsdom",
  setupFilesAfterEnv: ["./jest.setup.ts"],
  testMatch: ["**/__tests__/**/*.spec.(ts|tsx)"],
  transform: {
    "^.+\\.(ts|tsx)$": ["ts-jest",{
      tsconfig: "tsconfig.jest.json",
    }],
  },
  moduleNameMapper: {
    "\\.(css|less)$": "identity-obj-proxy",
  },
};

