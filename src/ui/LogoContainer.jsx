/* ----------------------------- */
/* IMPORTS                       */
/* ----------------------------- */
import { StyledLogoContainer, StyledMainHeader } from "./StyledComponents";
import LogoIcon from "../icons/LogoIcon";

/* ----------------------------- */
/* COMPONENT                     */
/* ----------------------------- */
const LogoContainer = () => {
  return (
    <StyledLogoContainer>
      <LogoIcon />
      <StyledMainHeader>I-EMER</StyledMainHeader>
    </StyledLogoContainer>
  );
};

/* ----------------------------- */
/* EXPORTS                       */
/* ----------------------------- */
export default LogoContainer;
