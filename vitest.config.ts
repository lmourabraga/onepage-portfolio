import path from "node:path";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: [
      {
        find: /^@\/(.*)/,
        replacement: `${path.resolve(import.meta.dirname, "src")}/$1`,
      },
      {
        find: /^\.@\/?(.*)/,
        replacement: `${path.resolve(import.meta.dirname, "src")}/$1`,
      },
    ],
  },
  test: {
    environment: "jsdom",
    pool: "vmThreads",
    setupFiles: ["./src/test/setup.ts"],
    include: ["src/**/*.{test,spec}.{ts,tsx}"],
  },
});
