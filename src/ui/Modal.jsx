/* ----------------------------- */
/* IMPORTS                       */
/* ----------------------------- */
import {
  StyledDialog,
  StyledButton,
  StyledGridContainer,
} from "./StyledComponents";
import CloseIcon from "../icons/CloseIcon";
import { useImperativeHandle, useRef } from "react";
import CheckedIcon from "../icons/CheckedIcon";

/* ----------------------------- */
/* COMPONENT                     */
/* ----------------------------- */
const Modal = ({ type, ref, handleConfirm, children }) => {
  const dialogRef = useRef(null);

  const handleOpen = () => {
    const modal = dialogRef.current;
    modal.showModal();
  };

  const handleClose = () => {
    const modal = dialogRef.current;
    modal.close();
  };

  useImperativeHandle(ref, () => ({
    open: handleOpen,
    close: handleClose,
  }));

  return (
    <StyledDialog ref={dialogRef}>
      {type === "notice" && (
        <StyledButton
          onClick={handleClose}
          className="basic"
          $display="inline-block"
          title="Bezárás"
        >
          <CloseIcon />
        </StyledButton>
      )}
      {children}
      {type === "confirm" && (
        <StyledGridContainer $templatecolumns="repeat(2, 1fr)">
          <StyledButton
            onClick={() => {
              handleConfirm();
              handleClose();
            }}
          >
            <CheckedIcon />
            MEGERŐSÍTEM
          </StyledButton>
          <StyledButton onClick={handleClose}>
            <CloseIcon />
            MÉGSEM
          </StyledButton>
        </StyledGridContainer>
      )}
    </StyledDialog>
  );
};

/* ----------------------------- */
/* EXPORTS                       */
/* ----------------------------- */
export default Modal;
