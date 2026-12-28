/* ----------------------------- */
/* IMPORTS                       */
/* ----------------------------- */
import {
  createDocument,
  updateDocument,
  cancelDocument,
} from "./basicApiFunctions";
import fetchfactory from "../utilities/fetchfactory.mjs";

/* ----------------------------- */
/* CONSTANTS                     */
/* ----------------------------- */
const collection = "comments";
const subject = "hozzászólás";

/* ----------------------------- */
/* API FUNCTIONS                 */
/* ----------------------------- */
const getCommentsByAnchor = async (anchorId) => {
  const commentResponse = await fetchfactory({
    collection: "comments/anchor",
    method: "get",
    param: anchorId,
    input: null,
    subject,
    emptyResult: [],
  });
  if (commentResponse.status === "error")
    throw new Error(commentResponse.message);
  return commentResponse.output;
};

const getCommentNumberByAnchor = async (anchorId) => {
  const commentResponse = await fetchfactory({
    collection: "comments/count",
    method: "get",
    param: anchorId,
    input: null,
    subject,
    emptyResult: 0,
  });
  if (commentResponse.status === "error")
    throw new Error(commentResponse.message);
  return commentResponse.output;
};

const getLatestComments = async () => {
  const commentResponse = await fetchfactory({
    collection: "comments",
    method: "get",
    param: "",
    input: null,
    subject,
    emptyResult: 0,
  });
  if (commentResponse.status === "error")
    throw new Error(commentResponse.message);
  return commentResponse.output;
};

const createComment = async (formData) => {
  return await createDocument({
    collection,
    subject,
    formData,
  });
  /*   const commentResponse = await fetchfactory({
    collection: "comments",
    method: "post",
    param: "",
    input: formData,
    subject: "hozzászólás",
    emptyResult: null,
  });
  if (commentResponse.status === "error")
    throw new Error(commentResponse.message);
  return commentResponse.output; */
};

const updateComment = async (commentId, formData) => {
  return await updateDocument({
    collection,
    subject,
    formData,
    documentId: commentId,
  });
  /*   const commentResponse = await fetchfactory({
    collection: "comments",
    method: "patch",
    param: commentId,
    input: formData,
    subject: "hozzászólás",
    emptyResult: null,
  });
  if (commentResponse.status === "error")
    throw new Error(commentResponse.message);
  return commentResponse.output; */
};

const cancelComment = async (commentId) => {
  return await cancelDocument({
    collection,
    subject,
    documentId: commentId,
  });
  /*   const commentResponse = await fetchfactory({
    collection: "comments",
    method: "patch",
    param: commentId,
    input: { isCancelled: true },
    subject: "hozzászólás",
    emptyResult: null,
  });
  if (commentResponse.status === "error")
    throw new Error(commentResponse.message);
  return commentResponse.output; */
};

/* ----------------------------- */
/* EXPORTS                       */
/* ----------------------------- */
export {
  getCommentsByAnchor,
  getCommentNumberByAnchor,
  getLatestComments,
  createComment,
  updateComment,
  cancelComment,
};
