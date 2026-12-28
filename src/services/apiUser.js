/* ----------------------------- */
/* IMPORTS                       */
/* ----------------------------- */
import {
  getDocuments,
  createDocument,
  updateDocument,
} from "./basicApiFunctions";
import fetchfactory from "../utilities/fetchfactory.mjs";

/* ----------------------------- */
/* CONSTANTS                     */
/* ----------------------------- */
const collection = "users";
const subject = "felhasználó";

/* ----------------------------- */
/* API FUNCTIONS                 */
/* ----------------------------- */
async function getUsers() {
  return await getDocuments({ collection, subject });
}

async function getCurrentUser() {
  const userResponse = await fetchfactory({
    collection: "users/me",
    method: "get",
    param: "",
    input: null,
    subject: "bejelentkezett felhasználó",
    emptyResult: null,
  });
  if (userResponse.status === "error") throw new Error(userResponse.message);
  return userResponse.output[0];
}

async function createUser(formData) {
  return await createDocument({
    collection,
    subject,
    formData,
  });
}

async function updateUser(formData, userId) {
  return await updateDocument({
    collection,
    subject,
    formData,
    documentId: userId,
  });
}

/* ----------------------------- */
/* EXPORTS                       */
/* ----------------------------- */
export { getUsers, getCurrentUser, createUser, updateUser };
