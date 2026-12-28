/* ----------------------------- */
/* IMPORTS                       */
/* ----------------------------- */
import { useGetCurrentUser } from "../features/authentication/useUser";
import { useGetInfos } from "../features/useInfo";
import { useGetRecruits } from "../features/useRecruit";
import { useGetVotes } from "../features/useVote";
import { useGetLatestComments } from "../features/useComment";
import { StyledVerticalContainer } from "../ui/StyledComponents";
import DashboardField from "../ui/DashboardField";
import LocalLoader from "../ui/LocalLoader";
import QueryError from "../ui/QueryError";
import {
  getIsWithinDeadline,
  getIsWithinOneWeek,
  getDidNotRead,
  getDidApply,
  getDidVote,
} from "../utilities/helperfunctions.jsx";

/* ----------------------------- */
/* COMPONENT                     */
/* ----------------------------- */
const Dashboard = () => {
  const {
    isLoadingCurrentUser,
    user: currentUser,
    error: getCurrentUserError,
  } = useGetCurrentUser();

  const { isLoadingInfos, infos, error: getInfosError } = useGetInfos();
  const {
    isLoadingRecruits,
    recruits,
    error: getRecruitsError,
  } = useGetRecruits();
  const { isLoadingVotes, votes, error: getVotesError } = useGetVotes();
  const {
    isLoadingLatestComments,
    error: getLatestCommentsError,
    latestComments,
  } = useGetLatestComments();

  const isLoading =
    isLoadingCurrentUser ||
    isLoadingInfos ||
    isLoadingRecruits ||
    isLoadingVotes ||
    isLoadingLatestComments;
  const loadError =
    getCurrentUserError ||
    getInfosError ||
    getRecruitsError ||
    getVotesError ||
    getLatestCommentsError;

  if (isLoading)
    return (
      <>
        <div></div>
        <LocalLoader />
      </>
    );
  if (loadError)
    return <QueryError error={loadError} subject="A lekérdezések" />;

  const listedDocuments = [...infos, ...recruits, ...votes];

  const didNotReadDocuments = listedDocuments.filter((document) =>
    getDidNotRead(document.audience, currentUser.id),
  );

  const expiringRecruitmentsAndVotes = listedDocuments.filter(
    (document) =>
      (document.type === "recruitment" || document.type === "vote") &&
      getIsWithinOneWeek(document.deadline),
  );

  const didNotApplyRecruitments = listedDocuments.filter(
    (document) =>
      document.type === "recruitment" &&
      getIsWithinDeadline(document.deadline) &&
      !getDidApply(document, currentUser.id),
  );

  const didNotVoteVotes = listedDocuments.filter(
    (document) =>
      document.type === "vote" &&
      getIsWithinDeadline(document.deadline) &&
      !getDidVote(document, currentUser.id),
  );

  const isResponsibleInfos = listedDocuments.filter(
    (document) => document.responsible === currentUser.id,
  );

  const isCooperativeInfos = listedDocuments.filter((document) =>
    document.cooperatives?.some(
      (cooperative) => cooperative === currentUser.id,
    ),
  );

  const dashboardFieldArray = [
    {
      headingText: "Olvasatlan bejegyzések:",
      documents: didNotReadDocuments,
    },
    {
      headingText: "Lejáró határidős toborzások és szavazások:",
      documents: expiringRecruitmentsAndVotes,
    },
    {
      headingText: "Toborzások amelyekre még nem jelentkeztél:",
      documents: didNotApplyRecruitments,
    },
    {
      headingText: "Szavazások amelyekben még nem vettél részt:",
      documents: didNotVoteVotes,
    },
    {
      headingText: "Bejegyzések, amelyekért felelős vagy:",
      documents: isResponsibleInfos,
    },
    {
      headingText: "Bejegyzések, amelyekben együttműködő vagy:",
      documents: isCooperativeInfos,
    },
    {
      headingText: "Legutóbbi hozzászólások:",
      documents: latestComments,
      isComments: true,
    },
  ];

  return (
    <main className="span-2">
      <StyledVerticalContainer $align="stretch">
        {dashboardFieldArray.map((fieldData) => (
          <DashboardField
            key={fieldData.headingText}
            headingText={fieldData.headingText}
            documents={fieldData.documents}
            currenUserId={currentUser.id}
            isComments={fieldData.isComments}
          />
        ))}
      </StyledVerticalContainer>
    </main>
  );
};

/* ----------------------------- */
/* EXPORTS                       */
/* ----------------------------- */
export default Dashboard;
