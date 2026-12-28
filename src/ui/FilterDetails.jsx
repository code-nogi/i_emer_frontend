/* ----------------------------- */
/* IMPORTS                       */
/* ----------------------------- */
import { useState } from "react";
import { StyledDetails, StyledButton } from "./StyledComponents";

/* ----------------------------- */
/* COMPONENT                     */
/* ----------------------------- */
const FilterDetails = ({
  summaryIcon,
  summarySubject,
  summaryExtra,
  initialOpen = false,
  children,
}) => {
  const [isOpen, setIsOpen] = useState(initialOpen);

  return (
    <StyledDetails
      $display="flex"
      open={isOpen}
      onToggle={(event) => setIsOpen(event.target.open)}
      $padding="1cqw"
    >
      <summary onClick={(event) => event.preventDefault()}>
        <StyledButton
          type="button"
          $size="1.5"
          onClick={(event) => {
            event.preventDefault();
            setIsOpen((previousIsOpen) => !previousIsOpen);
          }}
          title="Szűrők megnyitása/bezárása "
        >
          {summaryIcon}
          {summarySubject &&
            `${summarySubject} ${isOpen ? "bezárása" : "megnyitása"}`.toUpperCase()}
        </StyledButton>
        {summaryExtra}
      </summary>
      {children}
    </StyledDetails>
  );
};

/* ----------------------------- */
/* EXPORTS                       */
/* ----------------------------- */
export default FilterDetails;
