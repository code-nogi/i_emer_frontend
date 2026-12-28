/* ----------------------------- */
/* IMPORTS                       */
/* ----------------------------- */
import {
  StyledVerticalContainer,
  StyledUserContainer,
} from "./StyledComponents";
import { useGetCurrentUser } from "../features/authentication/useUser";
import LocalLoader from "./LocalLoader";
import QueryError from "./QueryError";
import { getUserIcon, getFullName } from "../utilities/helperfunctions.jsx";

/* ----------------------------- */
/* COMPONENT                     */
/* ----------------------------- */
const UserLoggedIn = () => {
  const {
    isLoadingCurrentUser,
    error: loadError,
    user: currentUser,
  } = useGetCurrentUser();

  if (isLoadingCurrentUser)
    return <LocalLoader flexdirection="row" svgwidth="2.5cqw" size="2.5cqw" />;
  if (loadError)
    return (
      <QueryError error={loadError} subject="Felhasználó" isSmall={true} />
    );

  return (
    <StyledUserContainer>
      {getUserIcon(currentUser.iconKey, currentUser.iconColor)}
      <StyledVerticalContainer>
        <h3>{getFullName(currentUser)}</h3>
        <p>{currentUser.position}</p>
      </StyledVerticalContainer>
    </StyledUserContainer>
  );
};

/* ----------------------------- */
/* EXPORTS                       */
/* ----------------------------- */
export default UserLoggedIn;
