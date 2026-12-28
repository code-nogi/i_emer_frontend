/* ----------------------------- */
/* IMPORTS                       */
/* ----------------------------- */
import {
  getDocuments,
  getSingleDocument,
  createDocument,
  updateDocument,
  updateReadDocument,
  closeDocument,
  reopenDocument,
} from "./basicApiFunctions";

/* ----------------------------- */
/* CONSTANTS                     */
/* ----------------------------- */
const collection = "informations";
const subject = "információ";

/* ----------------------------- */
/* API FUNCTIONS                 */
/* ----------------------------- */
const getInfos = async (isClosed) => {
  return await getDocuments({ collection, subject, isClosed });
};

const getInfoById = async (infoId) => {
  return await getSingleDocument({ collection, subject, key: infoId });
};

const createInfo = async (formData) => {
  return await createDocument({ collection, subject, formData });
};

const updateInfo = async (formData, infoId) => {
  return await updateDocument({
    collection,
    subject,
    formData,
    documentId: infoId,
  });
};

const updateReadInfo = async (infoId) => {
  return await updateReadDocument({ collection, documentId: infoId });
};

const closeInfo = async (infoId) => {
  return await closeDocument({ collection, subject, documentId: infoId });
};

const reopenInfo = async (infoId) => {
  return await reopenDocument({ collection, subject, documentId: infoId });
};

/* ----------------------------- */
/* EXPORTS                       */
/* ----------------------------- */
export {
  getInfos,
  getInfoById,
  createInfo,
  updateInfo,
  updateReadInfo,
  closeInfo,
  reopenInfo,
};
