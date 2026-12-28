/* ----------------------------- */
/* IMPORTS                       */
/* ----------------------------- */
import { getSingleDocument } from "./basicApiFunctions";

/* ----------------------------- */
/* CONSTANTS                     */
/* ----------------------------- */
const collection = "constants";

/* ----------------------------- */
/* API FUNCTIONS                 */
/* ----------------------------- */
async function getConstant(constantKey) {
  return await getSingleDocument({
    collection,
    subject: "konstans",
    key: constantKey,
  });
}

/* ----------------------------- */
/* EXPORTS                       */
/* ----------------------------- */
export { getConstant };
