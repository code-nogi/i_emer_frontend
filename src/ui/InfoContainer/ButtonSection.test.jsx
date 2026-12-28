import { describe, it, expect, beforeEach, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import ButtonSection from "./ButtonSection";

/* ----------------------------------------------------------------- */
/* MOCKOK                                                            */
/* ----------------------------------------------------------------- */
// Az ability-t tesztenként állítjuk (vi.hoisted, hogy a vi.mock factory elérje).
const abilityMock = vi.hoisted(() => ({ can: () => false }));
vi.mock("../../features/authentication/AbilityContext", () => ({
  useAbility: () => abilityMock,
}));

// Részleges mock: a többi export (pl. NavLink, amit a StyledComponents használ)
// megmarad, csak a useNavigate-et cseréljük no-opra.
vi.mock("react-router", async (importOriginal) => ({
  ...(await importOriginal()),
  useNavigate: () => vi.fn(),
}));

// A Modalt egyszerű stubra cseréljük: a láthatósági mátrix tesztelésekor nem
// akarunk <dialog>/showModal-t futtatni, csak a gyerekeket megjeleníteni.
// (JSX nélkül, hogy a hoistolt factory ne függjön a React futásidőtől.)
vi.mock("../Modal", () => ({
  default: ({ children }) => children,
}));

// A mutation-hookok no-op változatai (a gombok megjelenését teszteljük, nem a
// hálózati hívásokat). Minden isPending=false, hogy a gombok ne "MENTÉS..."-t
// mutassanak és ne legyenek letiltva.
vi.mock("../../features/useInfo", () => ({
  useUpdateReadInfo: () => ({ updateRead: vi.fn(), isUpdatingRead: false }),
  useCloseInfo: () => ({ closeInfo: vi.fn(), isClosingInfo: false }),
  useReopenInfo: () => ({ reopenInfo: vi.fn(), isReopeningInfo: false }),
}));
vi.mock("../../features/useRecruit", () => ({
  useUpdateReadRecruit: () => ({ updateRead: vi.fn(), isUpdatingRead: false }),
  useUpdateApplyRecruit: () => ({ updateApply: vi.fn(), isUpdatingApply: false }),
  useCloseRecruit: () => ({ closeRecruit: vi.fn(), isClosingRecruit: false }),
  useReopenRecruit: () => ({ reopenRecruit: vi.fn(), isReopeningRecruit: false }),
}));
vi.mock("../../features/useVote", () => ({
  useUpdateReadVote: () => ({ updateRead: vi.fn(), isUpdatingRead: false }),
  useCloseVote: () => ({ closeVote: vi.fn(), isClosingVote: false }),
  useReopenVote: () => ({ reopenVote: vi.fn(), isReopeningVote: false }),
}));

/* ----------------------------------------------------------------- */
/* SEGÉDEK                                                           */
/* ----------------------------------------------------------------- */
const buildDocument = (overrides = {}) => ({
  _id: "doc1",
  type: "information",
  isClosed: false,
  audience: [],
  appliedFor: [],
  ...overrides,
});

beforeEach(() => {
  // Alaphelyzet: semmilyen jogosultság. Tesztenként felülírjuk.
  abilityMock.can = () => false;
});

/* ----------------------------------------------------------------- */
/* TESZTEK                                                           */
/* ----------------------------------------------------------------- */
describe("ButtonSection - gombok láthatósága", () => {
  it("nyitott bejegyzésnél, update joggal a SZERKESZTÉS látszik, az ÚJRANYITÁS nem", () => {
    abilityMock.can = (action) => action === "update";
    render(
      <ButtonSection
        document={buildDocument({ isClosed: false })}
        currentUserId="u1"
      />,
    );
    expect(screen.getByText("SZERKESZTÉS")).toBeInTheDocument();
    expect(screen.queryByText("ÚJRANYITÁS")).not.toBeInTheDocument();
  });

  it("lezárt bejegyzésnél, reopen joggal az ÚJRANYITÁS látszik, a SZERKESZTÉS nem", () => {
    abilityMock.can = (action) => action === "reopen";
    render(
      <ButtonSection
        document={buildDocument({ isClosed: true })}
        currentUserId="u1"
      />,
    );
    expect(screen.getByText("ÚJRANYITÁS")).toBeInTheDocument();
    expect(screen.queryByText("SZERKESZTÉS")).not.toBeInTheDocument();
  });

  it("lezárt bejegyzésnél reopen jog nélkül nincs ÚJRANYITÁS gomb", () => {
    abilityMock.can = () => false;
    render(
      <ButtonSection
        document={buildDocument({ isClosed: true })}
        currentUserId="u1"
      />,
    );
    expect(screen.queryByText("ÚJRANYITÁS")).not.toBeInTheDocument();
  });

  it("audience-tag, aki még nem olvasta, látja a MEGISMERTEM gombot", () => {
    render(
      <ButtonSection
        document={buildDocument({
          audience: [{ id: "u1", checkTime: null }],
        })}
        currentUserId="u1"
      />,
    );
    expect(screen.getByText("MEGISMERTEM")).toBeInTheDocument();
  });

  it("audience-en kívüli user nem látja a MEGISMERTEM / JELENTKEZEM gombot", () => {
    render(
      <ButtonSection
        document={buildDocument({
          type: "recruitment",
          audience: [{ id: "someoneElse", checkTime: null }],
        })}
        currentUserId="u1"
      />,
    );
    expect(screen.queryByText("MEGISMERTEM")).not.toBeInTheDocument();
    expect(screen.queryByText("JELENTKEZEM")).not.toBeInTheDocument();
  });

  it("a KIMENET gomb mindig megjelenik", () => {
    render(
      <ButtonSection document={buildDocument()} currentUserId="u1" />,
    );
    expect(screen.getByText("KIMENET")).toBeInTheDocument();
  });
});
