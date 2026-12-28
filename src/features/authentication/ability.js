/* ----------------------------- */
/* IMPORTS                       */
/* ----------------------------- */
import { createMongoAbility } from "@casl/ability";
import { unpackRules } from "@casl/ability/extra";

/* ----------------------------- */
/* ABILITY DEFINITION            */
/* ----------------------------- */
const defineAbilityFor = (user) =>
  createMongoAbility(user?.abilityRules ? unpackRules(user.abilityRules) : []);

/* ----------------------------- */
/* EXPORTS                       */
/* ----------------------------- */
export { defineAbilityFor };
