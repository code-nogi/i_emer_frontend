/* ----------------------------- */
/* IMPORTS                       */
/* ----------------------------- */
import { useRef } from "react";
import { useGetCurrentUser } from "../../features/authentication/useUser";
import { useCancelComment } from "../../features/useComment";
import { StyledCommentContainer, StyledButton } from "../StyledComponents";
import LocalLoader from "../LocalLoader";
import Modal from "../Modal";
import Details from "../Details";
import {
  getFullName,
  getDate,
  getAttachmentUrl,
} from "../../utilities/helperfunctions.jsx";
import CommentIcon from "../../icons/CommentIcon";
import WriteIcon from "../../icons/WriteIcon";
import DeleteIcon from "../../icons/DeleteIcon";

/* ----------------------------- */
/* COMPONENT                     */
/* ----------------------------- */
const Comment = ({ comment, commentMode, openForm }) => {
  const { isLoadingCurrentUser, user: currentUser } = useGetCurrentUser();
  const { cancel, isCancelling } = useCancelComment();
  const modalRef = useRef(null);

  const cancelCommentHandler = () => {
    cancel(comment._id);
  };

  const isLoading = isLoadingCurrentUser || isCancelling;
  if (isLoading) return <LocalLoader />;

  return (
    <li>
      <StyledCommentContainer>
        <p>{getDate(comment.createdAt)}</p>
        <p>{getFullName(comment.commentAuthorDetails)}</p>
        <p className="span-2">
          {comment.isCancelled
            ? "VISSZAVONT HOZZÁSZÓLÁS!"
            : comment.commentText}
        </p>
        <ul className="span-2">
          {comment.isCancelled
            ? null
            : comment.commentAttachments?.map((attachmentPath) => (
                <li key={attachmentPath.split(/[\\/]/).pop()}>
                  <a href={getAttachmentUrl(attachmentPath)}>
                    {attachmentPath.split(/[\\/]/).pop()}
                  </a>
                </li>
              ))}
        </ul>
        <div className="span-2 comment-button-part">
          <StyledButton
            className={
              commentMode?.mode === "reply" &&
              commentMode?.parent === comment._id &&
              "active"
            }
            onClick={() => openForm("reply", comment._id)}
            $display="inline-block"
            $padding="0"
            title="Válasz írása"
          >
            <CommentIcon />
          </StyledButton>
          {!comment.isCancelled &&
            currentUser._id === comment.commentAuthor && (
              <>
                <StyledButton
                  className={
                    commentMode?.mode === "edit" &&
                    commentMode?.commentToEdit._id === comment._id &&
                    "active"
                  }
                  onClick={() => openForm("edit", null, comment)}
                  $display="inline-block"
                  $padding="0"
                  title="Hozzászólás szerkesztése"
                >
                  <WriteIcon />
                </StyledButton>
                <StyledButton
                  onClick={() => modalRef.current.open()}
                  $display="inline-block"
                  $padding="0"
                  title="Hozzászólás visszavonása"
                >
                  <DeleteIcon />
                </StyledButton>
                <Modal
                  ref={modalRef}
                  type="confirm"
                  handleConfirm={cancelCommentHandler}
                >
                  <h3>Biztosan visszavonod a hozzászólást?</h3>
                </Modal>
              </>
            )}
        </div>
        {comment.children?.length > 0 && (
          <Details summaryText="Válaszok" className="span-2">
            <ul>
              {comment.children.map((childComment) => (
                <Comment
                  key={childComment._id}
                  comment={childComment}
                  commentMode={commentMode}
                  openForm={openForm}
                />
              ))}
            </ul>
          </Details>
        )}
      </StyledCommentContainer>
    </li>
  );
};

/* ----------------------------- */
/* EXPORTS                       */
/* ----------------------------- */
export default Comment;
