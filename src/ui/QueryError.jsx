/* ----------------------------- */
/* IMPORTS                       */
/* ----------------------------- */
import {
  StyledGridContainer,
  StyledParagraph,
  StyledButton,
} from "./StyledComponents";
import Modal from "./Modal";
import ErrorIcon from "../icons/ErrorIcon";
import EnterIcon from "../icons/EnterIcon";
import { useRef } from "react";

/* ----------------------------- */
/* COMPONENT                     */
/* ----------------------------- */
// React Query saját error/isError állapota sosem dob kivételt magától - ezt
// a komponensnek kell ellenőriznie és megjelenítenie, különben a lekérdezés
// hibája csendben átcsúszik, és az oldal undefined/hiányos adattal próbál
// tovább renderelni (ami később egy kriptikus, technikai render-hibaként
// robban - azt már az ErrorElement kapja el, de az felhasználó számára nem
// informatív).
const QueryError = ({ error, subject, isSmall = false }) => {
  const modalRef = useRef(null);

  const handleOpen = () => {
    modalRef.current.open();
  };

  return (
    <StyledGridContainer
      $templatecolumns={isSmall ? "2.5cqw auto 2.5cqw" : "4cqw auto 4cqw"}
      $gap="0.2cqw"
      $margininline="auto"
    >
      <ErrorIcon />
      <StyledParagraph
        $fontsize={isSmall ? "1.2cqw" : "2.5cqw"}
        $lineheight={isSmall ? "1.4cqw" : "3cqw"}
        $textwrap="auto"
      >{`${subject} betöltése sikertelen!`}</StyledParagraph>
      <StyledButton
        onClick={handleOpen}
        className="basic"
        $display="inline-block"
        $size={isSmall ? "2.5" : "4"}
        title="További információ a hibáról"
      >
        <EnterIcon />
      </StyledButton>
      <Modal ref={modalRef} type="notice">
        <h3>{error?.message || "Erről a hibáról nincs részletes leírás."}</h3>
      </Modal>
    </StyledGridContainer>
  );
};

/* ----------------------------- */
/* EXPORTS                       */
/* ----------------------------- */
export default QueryError;
