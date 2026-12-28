/* ----------------------------- */
/* IMPORTS                       */
/* ----------------------------- */
import fetchfactory, { API_ORIGIN } from "../utilities/fetchfactory.mjs";

/* ----------------------------- */
/* API FUNCTIONS                 */
/* ----------------------------- */
const getDocuments = async ({ collection, subject, isClosed }) => {
  const response = await fetchfactory({
    collection: collection,
    method: "get",
    param: isClosed ? "closed" : "",
    input: null,
    subject: subject,
    emptyResult: [],
  });
  if (response.status === "error") throw new Error(response.message);
  return response.output;
};

const getSingleDocument = async ({ collection, subject, key }) => {
  const response = await fetchfactory({
    collection: collection,
    method: "get",
    param: key,
    input: null,
    subject: subject,
    emptyResult: null,
  });
  if (response.status === "error") throw new Error(response.message);
  return response.output;
};

const createDocument = async ({ collection, subject, formData }) => {
  const response = await fetchfactory({
    collection: collection,
    method: "post",
    param: "",
    input: formData,
    subject: subject,
    emptyResult: null,
  });
  if (response.status === "error") throw new Error(response.message);
  return response.output;
};

const updateDocument = async ({
  collection,
  subject,
  formData,
  documentId,
}) => {
  const response = await fetchfactory({
    collection: collection,
    method: "patch",
    param: documentId,
    input: formData,
    subject: subject,
    emptyResult: null,
  });
  if (response.status === "error") throw new Error(response.message);
  return response.output;
};

const updateReadDocument = async ({ collection, documentId }) => {
  const response = await fetchfactory({
    collection: collection,
    updateMode: "/read",
    method: "patch",
    param: documentId,
    input: null,
    subject: "olvasási visszaigazolás",
    emptyResult: null,
  });
  if (response.status === "error") throw new Error(response.message);
  return response.output;
};

const updateApplyDocument = async ({ recruitId }) => {
  const response = await fetchfactory({
    collection: "recruitments/apply",
    method: "patch",
    param: recruitId,
    input: null,
    subject: "jelentkezés",
    emptyResult: null,
  });
  if (response.status === "error") throw new Error(response.message);
  return response.output;
};

const updateVotingOption = async ({ documentId, selectedOption }) => {
  const response = await fetchfactory({
    collection: "votes",
    updateMode: "/vote",
    method: "patch",
    param: documentId,
    input: { option: selectedOption },
    subject: "választás",
    emptyResult: null,
  });
  if (response.status === "error") throw new Error(response.message);
  return response.output;
};

const cancelDocument = async ({ collection, subject, documentId }) => {
  const response = await fetchfactory({
    collection: collection,
    method: "patch",
    param: documentId,
    input: { isCancelled: true },
    subject: subject,
    emptyResult: null,
  });
  if (response.status === "error") throw new Error(response.message);
  return response.output;
};

const closeDocument = async ({ collection, subject, documentId }) => {
  const response = await fetchfactory({
    collection: collection,
    method: "patch",
    param: `close/${documentId}`,
    input: null,
    subject: subject,
    emptyResult: null,
  });
  if (response.status === "error") throw new Error(response.message);
  return response.output;
};

const reopenDocument = async ({ collection, subject, documentId }) => {
  const response = await fetchfactory({
    collection: collection,
    method: "patch",
    param: `reopen/${documentId}`,
    input: null,
    subject: subject,
    emptyResult: null,
  });
  if (response.status === "error") throw new Error(response.message);
  return response.output;
};

// A PPT-export a backendtől bináris .pptx-et kap (nem JSON-t, nem fájl-URL-t),
// ezért nem a fetchfactory-n keresztül megy (az result.json()-t hívna), hanem
// saját fetch-csel a válasz BLOB-ját adja vissza - ezt a hívó tölti le.
const exportPPT = async ({ input, subject }) => {
  try {
    const result = await fetch(`${API_ORIGIN}/api/v1/pptexport`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
      credentials: "include",
    });
    if (!result.ok) {
      const errorData = await result.json().catch(() => ({}));
      throw new Error(
        errorData.message ||
          `HTTP ${result.status}: Hiba a ${subject} mentése során.`,
      );
    }
    return await result.blob();
  } catch (error) {
    if (error instanceof TypeError) {
      throw new Error("A szerverhez kapcsolódás sikertelen.", { cause: error });
    }
    throw error;
  }
};

/* ----------------------------- */
/* EXPORTS                       */
/* ----------------------------- */
export {
  getDocuments,
  getSingleDocument,
  createDocument,
  updateDocument,
  updateReadDocument,
  updateApplyDocument,
  updateVotingOption,
  cancelDocument,
  closeDocument,
  reopenDocument,
  exportPPT,
};
