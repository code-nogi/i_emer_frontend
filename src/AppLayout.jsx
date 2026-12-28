/* ----------------------------- */
/* IMPORTS                       */
/* ----------------------------- */
import { Outlet } from "react-router";
import { StyledAside } from "./ui/StyledComponents";
import LogoContainer from "./ui/LogoContainer";
import UserLoggedIn from "./ui/UserLoggedIn";
import BackgroundSVG from "./ui/BackgroundSVG";
import Menu from "./ui/Menu";
import GlobalLoader from "./ui/GlobalLoader";
import { AbilityProvider } from "./features/authentication/AbilityContext";

/* ----------------------------- */
/* COMPONENT                     */
/* ----------------------------- */
const AppLayout = () => {
  return (
    <AbilityProvider>
      <BackgroundSVG />
      <StyledAside>
        <LogoContainer />
        <UserLoggedIn />
        <Menu />
      </StyledAside>
      <Outlet />
      <GlobalLoader />
    </AbilityProvider>
  );
};

/* ----------------------------- */
/* EXPORTS                       */
/* ----------------------------- */
export default AppLayout;
