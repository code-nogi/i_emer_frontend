/* ----------------------------- */
/* IMPORTS                       */
/* ----------------------------- */
import { getFullName, getDateTime } from "../../utilities/helperfunctions.jsx";

/* ----------------------------- */
/* COMPONENT                     */
/* ----------------------------- */
const ExportSingleHeader = ({ document }) => {
  return (
    <>
      <h4>CÍM:</h4>
      <p>{document.title}</p>
      <h4>LÉTREHOZVA:</h4>
      <p>{getDateTime(document.createdAt)}</p>
      <h4>SZERZŐ:</h4>
      <p>{getFullName(document.authorDetails)}</p>
      <h4>FELELŐS:</h4>
      <p>{getFullName(document.responsibleDetails)}</p>
    </>
  );
};

/* ----------------------------- */
/* EXPORTS                       */
/* ----------------------------- */
export default ExportSingleHeader;
