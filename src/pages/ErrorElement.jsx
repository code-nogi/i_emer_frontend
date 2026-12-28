/* ----------------------------- */
/* IMPORTS                       */
/* ----------------------------- */
import { useRouteError, useNavigate } from "react-router";
import {
  StyledGridContainer,
  StyledButton,
  StyledParagraph,
} from "../ui/StyledComponents";
import ErrorIcon from "../icons/ErrorIcon";
import HomeIcon from "../icons/HomeIcon";

/* ----------------------------- */
/* COMPONENT                     */
/* ----------------------------- */
function ErrorElement({ message }) {
  const error = useRouteError();
  const navigate = useNavigate();

  return (
    <StyledGridContainer
      $templatecolumns="4cqw auto 4cqw"
      $gap="0.2cqw"
      $margininline="auto"
    >
      <ErrorIcon />
      <StyledParagraph $fontsize="2.5cqw" $lineheight="3cqw" $textwrap="auto">
        {message || error.message}
      </StyledParagraph>
      <StyledButton
        onClick={() => navigate("/")}
        className="basic"
        $display="inline-block"
        $size="4"
      >
        <HomeIcon />
      </StyledButton>
    </StyledGridContainer>
  );
}

/* ----------------------------- */
/* EXPORTS                       */
/* ----------------------------- */
export default ErrorElement;
