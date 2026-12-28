/* ----------------------------- */
/* IMPORTS                       */
/* ----------------------------- */
import { StyledGridContainer } from "../StyledComponents";

/* ----------------------------- */
/* COMPONENT                     */
/* ----------------------------- */
const OptionSelector = ({ optionText, children }) => {
  return (
    <StyledGridContainer
      $templatecolumns="1fr 1fr"
      $justify="start"
      $width="stretch"
    >
      <p>{optionText}</p>
      {children}
    </StyledGridContainer>
  );
};

/* ----------------------------- */
/* EXPORTS                       */
/* ----------------------------- */
export default OptionSelector;
