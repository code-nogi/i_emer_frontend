/* ----------------------------- */
/* IMPORTS                       */
/* ----------------------------- */
import {
  getDocuments,
  getSingleDocument,
  createDocument,
  updateDocument,
  updateReadDocument,
  updateApplyDocument,
  closeDocument,
  reopenDocument,
} from "./basicApiFunctions";

/* ----------------------------- */
/* CONSTANTS                     */
/* ----------------------------- */
const collection = "recruitments";
const subject = "toborzás";

/* ----------------------------- */
/* API FUNCTIONS                 */
/* ----------------------------- */
const getRecruits = async (isClosed = false) => {
  return await getDocuments({ collection, subject, isClosed });
};

const getRecruitById = async (recruitId) => {
  return await getSingleDocument({ collection, subject, key: recruitId });
};

const createRecruit = async (formData) => {
  return await createDocument({ collection, subject, formData });
};

const updateRecruit = async (formData, recruitId) => {
  return await updateDocument({
    collection,
    subject,
    formData,
    documentId: recruitId,
  });
};

const updateReadRecruit = async (recruitId) => {
  return await updateReadDocument({ collection, documentId: recruitId });
};

const updateApplyRecruit = async (recruitId) => {
  return await updateApplyDocument({ recruitId });
};

const closeRecruit = async (recruitId) => {
  return await closeDocument({ collection, subject, documentId: recruitId });
};

const reopenRecruit = async (recruitId) => {
  return await reopenDocument({ collection, subject, documentId: recruitId });
};

/* ----------------------------- */
/* EXPORTS                       */
/* ----------------------------- */
export {
  getRecruits,
  getRecruitById,
  createRecruit,
  updateRecruit,
  updateReadRecruit,
  updateApplyRecruit,
  closeRecruit,
  reopenRecruit,
};
