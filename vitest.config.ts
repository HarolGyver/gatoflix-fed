import path from "node:path";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

/**
 * Configuração do Vitest para testes unitários de componentes, hooks e serviços.
 * Mantém o alias `@` alinhado ao `tsconfig.json` e utiliza `jsdom` para simular o DOM.
 */
export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./vitest.setup.ts"],
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./"),
    },
  },
});
