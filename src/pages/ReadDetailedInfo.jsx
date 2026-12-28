/* ----------------------------- */
/* IMPORTS                       */
/* ----------------------------- */
import { useParams, useNavigate, useLocation } from "react-router";
import { useGetInfoById } from "../features/useInfo";
import { useGetRecruitById } from "../features/useRecruit";
import { useGetVoteById } from "../features/useVote";
import { StyledButton, StyledVerticalContainer } from "../ui/StyledComponents";
import InfoContainer from "../ui/InfoContainer/InfoContainer";
import LocalLoader from "../ui/LocalLoader";
import QueryError from "../ui/QueryError";
import BackwardIcon from "../icons/BackwardIcon";

/* ----------------------------- */
/* COMPONENT                     */
/* ----------------------------- */
const ReadDetailedInfo = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const documentType = location.state?.type;

  const { error: infoLoadError, info } = useGetInfoById(
    id,
    !documentType || documentType === "information",
  );

  const { error: recruitLoadError, recruit } = useGetRecruitById(
    id,
    !documentType || documentType === "recruitment",
  );

  const { error: voteLoadError, vote } = useGetVoteById(
    id,
    !documentType || documentType === "vote",
  );

  const document = info || recruit || vote;

  const loadError = !documentType
    ? infoLoadError && recruitLoadError && voteLoadError
    : documentType === "information"
      ? infoLoadError
      : documentType === "recruitment"
        ? recruitLoadError
        : voteLoadError;

  const isLoading = !document && !loadError;

  if (isLoading)
    return (
      <>
        <div></div>
        <LocalLoader />
      </>
    );

  if (loadError) return <QueryError error={loadError} subject="A bejegyzés" />;

  return (
    <main className="span-2">
      <StyledVerticalContainer $align="center">
        <StyledButton
          type="button"
          $size="1.5"
          $align="end"
          onClick={() => navigate(-1)}
          title="Vissza az előző oldalra"
        >
          <BackwardIcon />
          VISSZA
        </StyledButton>
        <InfoContainer document={document} />
      </StyledVerticalContainer>
    </main>
  );
};

/* ----------------------------- */
/* EXPORTS                       */
/* ----------------------------- */
export default ReadDetailedInfo;
