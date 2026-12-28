import { describe, it, expect } from "vitest";
import { API_ORIGIN } from "./fetchfactory.mjs";
import {
  getDidNotRead,
  getIsCloseable,
  getFullName,
  toArray,
  getAttachmentUrl,
} from "./helperfunctions.jsx";

/* ----------------------------------------------------------------- */
/* getDidNotRead - az adott user olvasatlanul hagyta-e a bejegyzést  */
/* ----------------------------------------------------------------- */
describe("getDidNotRead", () => {
  it("true, ha a user az audience-ben van és nincs checkTime-ja", () => {
    const audience = [
      { id: "u1", checkTime: null },
      { id: "u2", checkTime: "2026-01-01T00:00:00Z" },
    ];
    expect(getDidNotRead(audience, "u1")).toBe(true);
  });

  it("false, ha a usernek van checkTime-ja (már olvasta)", () => {
    const audience = [{ id: "u1", checkTime: "2026-01-01T00:00:00Z" }];
    expect(getDidNotRead(audience, "u1")).toBe(false);
  });

  it("false, ha a user nincs az audience-ben", () => {
    const audience = [{ id: "u2", checkTime: null }];
    expect(getDidNotRead(audience, "u1")).toBe(false);
  });
});

/* ----------------------------------------------------------------- */
/* getIsCloseable - lezárható-e a bejegyzés                          */
/* ----------------------------------------------------------------- */
describe("getIsCloseable", () => {
  const futureDeadline = new Date(Date.now() + 86400000).toISOString();
  const pastDeadline = new Date(Date.now() - 86400000).toISOString();

  it("information: true, ha mindenki olvasta és még nincs lezárva", () => {
    const document = {
      type: "information",
      isClosed: false,
      audience: [
        { id: "u1", checkTime: "2026-01-01T00:00:00Z" },
        { id: "u2", checkTime: "2026-01-02T00:00:00Z" },
      ],
    };
    expect(getIsCloseable(document)).toBe(true);
  });

  it("false, ha nem olvasta mindenki", () => {
    const document = {
      type: "information",
      isClosed: false,
      audience: [
        { id: "u1", checkTime: "2026-01-01T00:00:00Z" },
        { id: "u2", checkTime: null },
      ],
    };
    expect(getIsCloseable(document)).toBe(false);
  });

  it("false, ha már le van zárva", () => {
    const document = {
      type: "information",
      isClosed: true,
      audience: [{ id: "u1", checkTime: "2026-01-01T00:00:00Z" }],
    };
    expect(getIsCloseable(document)).toBe(false);
  });

  it("vote: false, amíg a határidő a jövőben van (még nem járt le)", () => {
    const document = {
      type: "vote",
      isClosed: false,
      deadline: futureDeadline,
      audience: [{ id: "u1", checkTime: "2026-01-01T00:00:00Z" }],
    };
    expect(getIsCloseable(document)).toBe(false);
  });

  it("vote: true, ha a határidő lejárt és mindenki olvasta", () => {
    const document = {
      type: "vote",
      isClosed: false,
      deadline: pastDeadline,
      audience: [{ id: "u1", checkTime: "2026-01-01T00:00:00Z" }],
    };
    expect(getIsCloseable(document)).toBe(true);
  });
});

/* ----------------------------------------------------------------- */
/* getFullName - teljes név összeállítása                            */
/* ----------------------------------------------------------------- */
describe("getFullName", () => {
  it("alapból nagybetűsíti és hozzáteszi a rendfokozatot", () => {
    const user = { lastname: "Kiss", firstname: "Anna", rank: "szds" };
    expect(getFullName(user)).toBe("KISS ANNA SZDS.");
  });

  it("isUpperCase=false esetén megtartja az eredeti írásmódot", () => {
    const user = { lastname: "Kiss", firstname: "Anna", rank: "szds" };
    expect(getFullName(user, false)).toBe("Kiss Anna szds.");
  });

  it("beilleszti a második keresztnevet, ha van", () => {
    const user = { lastname: "Nagy", firstname: "Béla", middlename: "Imre" };
    expect(getFullName(user)).toBe("NAGY BÉLA IMRE");
  });
});

/* ----------------------------------------------------------------- */
/* toArray - skalár/üres érték -> tömb normalizálás                  */
/* ----------------------------------------------------------------- */
describe("toArray", () => {
  it("a tömböt változatlanul adja vissza", () => {
    expect(toArray(["a", "b"])).toEqual(["a", "b"]);
  });

  it("skalárt egyelemű tömbbe csomagol", () => {
    expect(toArray("a")).toEqual(["a"]);
  });

  it("üres/undefined/null/boolean esetén üres tömböt ad", () => {
    expect(toArray(undefined)).toEqual([]);
    expect(toArray(null)).toEqual([]);
    expect(toArray("")).toEqual([]);
    expect(toArray(true)).toEqual([]);
  });
});

/* ----------------------------------------------------------------- */
/* getAttachmentUrl - a backend originhez fűzi a relatív útvonalat   */
/* ----------------------------------------------------------------- */
describe("getAttachmentUrl", () => {
  it("az API_ORIGIN elé fűzésével állítja elő az URL-t", () => {
    expect(getAttachmentUrl("/uploads/file.png")).toBe(
      `${API_ORIGIN}/uploads/file.png`,
    );
  });
});
