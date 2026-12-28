/* ----------------------------- */
/* IMPORTS                       */
/* ----------------------------- */
import { createContext, useContext, useMemo } from "react";
import { useGetCurrentUser } from "./useUser";
import { defineAbilityFor } from "./ability";

/* ----------------------------- */
/* CONTEXT                       */
/* ----------------------------- */
const AbilityContext = createContext(null);

const AbilityProvider = ({ children }) => {
  const { user: currentUser } = useGetCurrentUser();
  const ability = useMemo(() => defineAbilityFor(currentUser), [currentUser]);

  return (
    <AbilityContext.Provider value={ability}>
      {children}
    </AbilityContext.Provider>
  );
};

const useAbility = () => {
  const ability = useContext(AbilityContext);
  if (!ability) {
    throw new Error(
      "Az Abilitycontext csak AbilityProvider-en belül használható.",
    );
  }
  return ability;
};

/* ----------------------------- */
/* EXPORTS                       */
/* ----------------------------- */
export { AbilityProvider, useAbility };
