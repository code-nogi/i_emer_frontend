/* ----------------------------- */
/* IMPORTS                       */
/* ----------------------------- */
import { StyledDetails } from "./StyledComponents";
import TriangleIcon from "../icons/TriangleIcon";

/* ----------------------------- */
/* COMPONENT                     */
/* ----------------------------- */
const Details = ({
  summaryText,
  marginBottom,
  padding,
  className,
  children,
}) => {
  return (
    <StyledDetails
      $marginbottom={marginBottom}
      $padding={padding}
      className={className}
    >
      <summary title="Részletek megnyitása">
        <TriangleIcon className="summary-icon" />
        <p>{summaryText && summaryText}</p>
      </summary>
      {children}
    </StyledDetails>
  );
};

/* ----------------------------- */
/* EXPORTS                       */
/* ----------------------------- */
export default Details;
