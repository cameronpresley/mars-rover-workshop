import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    // Example configuration options
    globals: true,
    environment: "jsdom",
    include: ["**/*.{test,spec}.{js,mjs,cjs,ts,mts,cts,jsx,tsx}"],
  },
});
