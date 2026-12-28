// Minden teszt előtt betöltődik (lásd vitest.config.js: setupFiles).

// jest-dom matcherek (pl. toBeInTheDocument, toHaveTextContent) bekötése a
// Vitest expect-jébe.
import "@testing-library/jest-dom/vitest";

import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";

// A renderelt komponensek lebontása minden teszt után, hogy a tesztek ne
// szivárogjanak egymásba (a globals: true miatt az afterEach elérhető).
afterEach(() => {
  cleanup();
});
