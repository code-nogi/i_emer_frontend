/* ----------------------------- */
/* IMPORTS                       */
/* ----------------------------- */
import { StyledParagraph } from "../StyledComponents";
import SortButton from "./SortButton";

/* ----------------------------- */
/* COMPONENT                     */
/* ----------------------------- */
const TableHeader = ({ columnheaders, defaultSortKey }) => {
  return (
    <>
      {columnheaders.map((header, index) => (
        <div className="tableheader" key={`${header}-${index}`}>
          <StyledParagraph $fontsize="1.2cqw" $lineheight="1.5cqw">
            {header.text}
          </StyledParagraph>
          {header !== "" && (
            <SortButton
              sortKey={header.sortKey}
              defaultSortKey={defaultSortKey}
            />
          )}
        </div>
      ))}
    </>
  );
};

/* ----------------------------- */
/* EXPORTS                       */
/* ----------------------------- */
export default TableHeader;
