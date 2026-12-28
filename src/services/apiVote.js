/* ----------------------------- */
/* IMPORTS                       */
/* ----------------------------- */
import {
  getDocuments,
  getSingleDocument,
  createDocument,
  updateDocument,
  updateReadDocument,
  updateVotingOption,
  closeDocument,
  reopenDocument,
} from "./basicApiFunctions";

/* ----------------------------- */
/* CONSTANTS                     */
/* ----------------------------- */
const collection = "votes";
const subject = "szavazás";

/* ----------------------------- */
/* API FUNCTIONS                 */
/* ----------------------------- */
const getVotes = async (isClosed = false) => {
  return await getDocuments({ collection, subject, isClosed });
};

const getVoteById = async (voteId) => {
  return await getSingleDocument({ collection, subject, key: voteId });
};

const createVote = async (formData) => {
  return await createDocument({
    collection,
    subject,
    formData,
  });
};

const updateVote = async (formData, voteId) => {
  return await updateDocument({
    collection,
    subject,
    formData,
    documentId: voteId,
  });
};

const updateReadVote = async (voteId) => {
  return await updateReadDocument({ collection, documentId: voteId });
};

const updateVoting = async (voteId, selectedOption) => {
  return await updateVotingOption({ documentId: voteId, selectedOption });
};

const closeVote = async (voteId) => {
  return await closeDocument({ collection, subject, documentId: voteId });
};

const reopenVote = async (voteId) => {
  return await reopenDocument({ collection, subject, documentId: voteId });
};

/* ----------------------------- */
/* EXPORTS                       */
/* ----------------------------- */
export {
  getVotes,
  getVoteById,
  createVote,
  updateVote,
  updateReadVote,
  updateVoting,
  closeVote,
  reopenVote,
};
