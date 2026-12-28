/* ----------------------------- */
/* IMPORTS                       */
/* ----------------------------- */
import { useGetCurrentUser } from "../../features/authentication/useUser";
import { useGetConstant } from "../../features/useConstant";
import { StyledInfoContainer } from "../StyledComponents";
import LocalLoader from "../LocalLoader";
import QueryError from "../QueryError";
import GeneralSection from "./GeneralSection";
import VotingSection from "./VotingSection";
import ApplySection from "./ApplySection";
import AttachmentSection from "./AttachmentSection";
import CommentSection from "./CommentSection";
import ButtonSection from "./ButtonSection";

/* ----------------------------- */
/* COMPONENT                     */
/* ----------------------------- */
const InfoContainer = ({ document }) => {
  const {
    isLoadingCurrentUser,
    error: userLoadError,
    user: currentUser,
  } = useGetCurrentUser();

  const {
    isLoadingConstant,
    constant: topics,
    error: topicLoadError,
  } = useGetConstant("topics");

  const isLoading = isLoadingCurrentUser || isLoadingConstant;
  const loadError = userLoadError || topicLoadError;

  if (isLoading) return <LocalLoader />;
  if (loadError)
    return <QueryError error={loadError} subject="A lekérdezések" />;

  return (
    <StyledInfoContainer>
      <GeneralSection document={document} topics={topics} />
      {document.type === "vote" && (
        <VotingSection vote={document} currentUserId={currentUser.id} />
      )}
      {document.type === "recruitment" && <ApplySection recruit={document} />}
      <AttachmentSection document={document} />
      <CommentSection anchorId={document._id} anchorType={document.type} />
      <ButtonSection document={document} currentUserId={currentUser.id} />
    </StyledInfoContainer>
  );
};

/* ----------------------------- */
/* EXPORTS                       */
/* ----------------------------- */
export default InfoContainer;
