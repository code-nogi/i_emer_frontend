/* ----------------------------- */
/* IMPORTS                       */
/* ----------------------------- */
import { useState } from "react";
import {
  useGetCommentsByAnchor,
  useGetCommentNumberByAnchor,
} from "../../features/useComment";
import { StyledButton } from "../StyledComponents";
import LocalLoader from "../LocalLoader";
import QueryError from "../QueryError";
import Comment from "./Comment";
import CommentForm from "./CommentForm";
import Details from "../Details";
import CommentIcon from "../../icons/CommentIcon";

/* ----------------------------- */
/* CONSTANTS                     */
/* ----------------------------- */
const commentModeLegends = {
  create: "Új hozzászólás",
  reply: "Válasz",
  edit: "Szerkesztés",
};

/* ----------------------------- */
/* COMPONENT                     */
/* ----------------------------- */
const CommentSection = ({ anchorId, anchorType }) => {
  const {
    isLoadingComments,
    error: commentLoadError,
    comments,
  } = useGetCommentsByAnchor(anchorId);
  const {
    isLoadingCommentNumber,
    error: commentNumberLoadError,
    commentNumber,
  } = useGetCommentNumberByAnchor(anchorId);

  const [commentMode, setCommentMode] = useState(null);

  const openCommentFormHandler = (mode, parent, commentToEdit) => {
    const commentModeObject = {
      mode,
      anchor: anchorId,
      anchorType: anchorType,
      parent,
      legend: commentModeLegends[mode],
      commentToEdit,
    };
    setCommentMode((current) => (current ? null : commentModeObject));
  };

  const isLoading = isLoadingComments || isLoadingCommentNumber;
  const loadError = commentLoadError || commentNumberLoadError;

  if (isLoading) return <LocalLoader />;
  if (loadError)
    return <QueryError error={loadError} subject="A lekérdezések" />;

  return (
    <>
      <h4>HOZZÁSZÓLÁSOK:</h4>
      <div>
        <StyledButton
          className={commentMode?.mode === "create" && "active"}
          onClick={() => openCommentFormHandler("create")}
          $display="inline-block"
          $padding="0"
          title="Hozzászólás írása"
        >
          <CommentIcon />
        </StyledButton>
        {commentNumber > 0 && (
          <Details summaryText={commentNumber}>
            <ul>
              {comments.map((comment) => (
                <Comment
                  key={comment._id}
                  comment={comment}
                  commentMode={commentMode}
                  openForm={openCommentFormHandler}
                />
              ))}
            </ul>
          </Details>
        )}
      </div>
      {commentMode && (
        <div className="span-2">
          <CommentForm commentMode={commentMode} />
        </div>
      )}
    </>
  );
};

/* ----------------------------- */
/* EXPORTS                       */
/* ----------------------------- */
export default CommentSection;
