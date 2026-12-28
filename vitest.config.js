/// <reference types="vitest/config" />
import { defineConfig } from "vitest/config";

// Külön config (nem a vite.config.js-be ágyazva), hogy a dev/build futtatás ne
// függjön a vitest telepítésétől. A Vitest a vitest.config.js-t előnyben
// részesíti a vite.config.js-szel szemben.
export default defineConfig({
  // A projekt a JSX automatikus runtime-ját használja (nincs `import React`
  // a komponensekben), ezért a teszt-transzformnak is az automatikus runtime-ot
  // kell emitálnia - különben "React is not defined" hibát kapnánk.
  esbuild: { jsx: "automatic" },
  test: {
    // describe/it/expect/vi globálisan, import nélkül.
    globals: true,
    // DOM a komponenstesztekhez (React Testing Library).
    environment: "jsdom",
    // Közös beállítások minden teszt előtt (jest-dom matcherek, cleanup).
    setupFiles: "./src/test/setup.js",
    // A styled-components CSS feldolgozását nem kell a tesztekben lefuttatni.
    css: false,
  },
});
