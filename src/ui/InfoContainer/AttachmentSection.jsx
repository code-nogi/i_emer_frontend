/* ----------------------------- */
/* IMPORTS                       */
/* ----------------------------- */
import { getAttachmentUrl } from "../../utilities/helperfunctions.jsx";

/* ----------------------------- */
/* COMPONENT                     */
/* ----------------------------- */
const AttachmentSection = ({ document }) => {
  return (
    <>
      <h4>CSATOLMÁNYOK:</h4>
      <ul>
        {document.attachments.map((attachmentPath) => (
          <li key={attachmentPath.split(/[\\/]/).pop()}>
            <a href={getAttachmentUrl(attachmentPath)}>
              {attachmentPath.split(/[\\/]/).pop()}
            </a>
          </li>
        ))}
      </ul>
    </>
  );
};

/* ----------------------------- */
/* EXPORTS                       */
/* ----------------------------- */
export default AttachmentSection;
