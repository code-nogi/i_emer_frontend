/* ----------------------------- */
/* IMPORTS                       */
/* ----------------------------- */
import { useRef } from "react";
import {
  getFullName,
  getDateTime,
  createCalendarEvent,
} from "../../utilities/helperfunctions.jsx";
import { StyledGridContainer, StyledButton } from "../StyledComponents";
import Details from "../Details";
import Modal from "../Modal";
import CheckedIcon from "../../icons/CheckedIcon";
import CalendarIcon from "../../icons/CalendarIcon";

/* ----------------------------- */
/* COMPONENT                     */
/* ----------------------------- */
const GeneralSection = ({ document, topics = null }) => {
  const modalRef = useRef(null);

  const handleCalendarEvent = () => {
    createCalendarEvent(document);
    modalRef.current.open();
  };

  return (
    <>
      {document.isClosed && <h4 className="span-2">LEZÁRT BEJEGYZÉS!</h4>}
      <h4>CÍM:</h4>
      <p>{document.title}</p>
      {document.topics && topics && (
        <>
          <h4>TÉMÁK:</h4>
          <p>
            {document.topics
              .map((topicKey) => topics[topicKey].name)
              .join(", ")}
          </p>
        </>
      )}
      <h4>LÉTREHOZVA:</h4>
      <p>{getDateTime(document.createdAt)}</p>
      <h4>FRISSÍTVE:</h4>
      <p>{getDateTime(document.updatedAt)}</p>
      {document.deadline && (
        <>
          <h4>HATÁRIDŐ:</h4>
          <StyledGridContainer $templatecolumns="auto 2.5cqw" $gap="0.5cqw">
            <p>{getDateTime(document.deadline)}</p>
            <StyledButton
              type="button"
              onClick={handleCalendarEvent}
              $display="inline-block"
              $padding="0.1cqw"
              title="Mentés a MS Outlook naptárba"
            >
              <CalendarIcon />
            </StyledButton>
          </StyledGridContainer>
          <Modal ref={modalRef} type="notice">
            <h3>{`A letöltések mappában indítsa el a ${document.title}.ics file-t a határidő MS Outlook naptárba való rögzítéséhez.`}</h3>
          </Modal>
        </>
      )}
      <h4>SZERZŐ:</h4>
      <p>{getFullName(document.authorDetails)}</p>
      <h4>FELELŐS:</h4>
      <p>{getFullName(document.responsibleDetails)}</p>
      {document.cooperatives && (
        <>
          <h4>EGYÜTTMŰKŐDŐK:</h4>
          {document.cooperatives.length > 0 ? (
            <Details summaryText={document.cooperatives.length}>
              <ul>
                {document.cooperativesDetails.map((cooperative) => (
                  <li key={cooperative.id}>{getFullName(cooperative)}</li>
                ))}
              </ul>
            </Details>
          ) : (
            <p>-</p>
          )}
        </>
      )}
      <h4>MEGISMERTÉK:</h4>
      <Details
        summaryText={`${document.audience.filter((audience) => audience.checkTime).length} / ${document.audienceDetails.length}`}
      >
        <ul>
          {document.audienceDetails.map((audience) => (
            <li key={audience.id} className="grid">
              {getFullName(audience)}
              {document.audience.find((person) => person.id === audience.id)
                ?.checkTime && <CheckedIcon />}
            </li>
          ))}
        </ul>
      </Details>
      <h4 className="span-2">SZÖVEG:</h4>
      <p className="span-2">{document.description}</p>
    </>
  );
};

/* ----------------------------- */
/* EXPORTS                       */
/* ----------------------------- */
export default GeneralSection;
