/* ----------------------------- */
/* IMPORTS                       */
/* ----------------------------- */
import SearchSection from "../ui/SearchSection";
import { StyledVerticalContainer } from "../ui/StyledComponents";
import { useGetInfos } from "../features/useInfo";
import { useGetRecruits } from "../features/useRecruit";
import { useGetVotes } from "../features/useVote";
import { useGetCurrentUser } from "../features/authentication/useUser";
import InfoTable from "../ui/TableComponents/InfoTable";
import LocalLoader from "../ui/LocalLoader";
import QueryError from "../ui/QueryError";
import SubMenu from "../ui/SubMenu";
import CheckedIcon from "../icons/CheckedIcon";
import CloseIcon from "../icons/CloseIcon";

/* ----------------------------- */
/* COMPONENT                     */
/* ----------------------------- */
const ReadSearch = ({ isClosed }) => {
  const { isLoadingInfos, error: getInfosError, infos } = useGetInfos(isClosed);
  const {
    isLoadingRecruits,
    error: getRecruitsError,
    recruits,
  } = useGetRecruits(isClosed);
  const { isLoadingVotes, error: getVotesError, votes } = useGetVotes(isClosed);
  const {
    isLoadingCurrentUser,
    user: currentUser,
    error: getCurrentUserError,
  } = useGetCurrentUser();

  const isLoading =
    isLoadingInfos ||
    isLoadingRecruits ||
    isLoadingVotes ||
    isLoadingCurrentUser;
  const loadError =
    getInfosError || getRecruitsError || getVotesError || getCurrentUserError;

  if (isLoading)
    return (
      <>
        <div></div>
        <LocalLoader />
      </>
    );
  if (loadError)
    return <QueryError error={loadError} subject="A bejegyzések listájának" />;

  const listedDocuments = [...infos, ...recruits, ...votes];

  const menuOptions = [
    { path: "/read/search", icon: <CheckedIcon />, text: "ÉLŐ BEJEGYZÉSEK" },
    {
      path: "/read/search/closed",
      icon: <CloseIcon />,
      text: "LEZÁRT BEJEGYZÉSEK",
    },
  ];

  return (
    <>
      <SubMenu menuOptions={menuOptions} />
      <main>
        <SearchSection />
        <StyledVerticalContainer>
          <InfoTable
            documents={listedDocuments}
            currentuserId={currentUser._id}
          />
        </StyledVerticalContainer>
      </main>
    </>
  );
};

/* ----------------------------- */
/* EXPORTS                       */
/* ----------------------------- */
export default ReadSearch;
