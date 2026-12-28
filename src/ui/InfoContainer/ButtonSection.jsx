/* ----------------------------- */
/* IMPORTS                       */
/* ----------------------------- */
import { useRef, useState } from "react";
import { useNavigate } from "react-router";
import { subject } from "@casl/ability";
import { useAbility } from "../../features/authentication/AbilityContext";
import {
  useUpdateReadInfo,
  useCloseInfo,
  useReopenInfo,
} from "../../features/useInfo";
import {
  useUpdateReadRecruit,
  useUpdateApplyRecruit,
  useCloseRecruit,
  useReopenRecruit,
} from "../../features/useRecruit";
import {
  useUpdateReadVote,
  useCloseVote,
  useReopenVote,
} from "../../features/useVote";
import {
  getDidNotRead,
  getIsCloseable,
} from "../../utilities/helperfunctions.jsx";
import { StyledButton, StyledParagraph } from "../StyledComponents";
import Modal from "../Modal";
import CheckedIcon from "../../icons/CheckedIcon";
import WriteIcon from "../../icons/WriteIcon";
import CloseIcon from "../../icons/CloseIcon";
import StarIcon from "../../icons/StarIcon";
import SaveIcon from "../../icons/SaveIcon";

/* ----------------------------- */
/* COMPONENT                     */
/* ----------------------------- */
const pathSelector = {
  information: "info",
  recruitment: "recruitment",
  vote: "vote",
};

const confirmMessages = {
  close:
    "Biztosan lezárod a bejegyzést? A bejegyzés a továbbiakban nem lesz szerkeszthető.",
  read: "Megjelölöd a bejegyzést olvasottként? Ez a művelet nem vonható vissza.",
  apply: "Biztosan jelentkezel a toborzásra? Ez a művelet nem vonható vissza.",
};

/* ----------------------------- */
/* COMPONENT                     */
/* ----------------------------- */
const ButtonSection = ({ document, currentUserId }) => {
  const navigate = useNavigate();
  const ability = useAbility();
  const modalRef = useRef(null);
  const [mutationType, setMutationType] = useState("");

  const { updateRead: updateReadInfo, isUpdatingRead: isUpdatingReadInfo } =
    useUpdateReadInfo();
  const { updateRead: updateReadRecruit, isUpdatingRead: isUpdatingRecruit } =
    useUpdateReadRecruit();
  const { updateRead: updateReadVote, isUpdatingRead: isUpdatingReadVote } =
    useUpdateReadVote();
  const { updateApply, isUpdatingApply } = useUpdateApplyRecruit();
  const { closeInfo, isClosingInfo } = useCloseInfo();
  const { closeRecruit, isClosingRecruit } = useCloseRecruit();
  const { closeVote, isClosingVote } = useCloseVote();
  const { reopenInfo, isReopeningInfo } = useReopenInfo();
  const { reopenRecruit, isReopeningRecruit } = useReopenRecruit();
  const { reopenVote, isReopeningVote } = useReopenVote();

  const editHandler = () => {
    navigate(`/create/${pathSelector[document.type]}`, {
      state: document,
    });
  };

  const readHandler = () => {
    switch (document.type) {
      case "information":
        updateReadInfo(document._id);
        break;
      case "recruitment":
        updateReadRecruit(document._id);
        break;
      case "vote":
        updateReadVote(document._id);
        break;
    }
  };

  const exportHandler = () => {
    navigate(`/export/${document._id}`, { state: { type: document.type } });
  };

  const applyHandler = () => {
    updateApply(document._id);
  };

  const closeHandler = () => {
    switch (document.type) {
      case "information":
        closeInfo(document._id);
        break;
      case "recruitment":
        closeRecruit(document._id);
        break;
      case "vote":
        closeVote(document._id);
        break;
    }
  };

  const reopenHandler = () => {
    switch (document.type) {
      case "information":
        reopenInfo(document._id);
        break;
      case "recruitment":
        reopenRecruit(document._id);
        break;
      case "vote":
        reopenVote(document._id);
        break;
    }
  };

  const getHandler = (type) => {
    switch (type) {
      case "read":
        readHandler();
        break;
      case "apply":
        applyHandler();
        break;
      case "close":
        closeHandler();
        break;
    }
  };

  const confirmHandler = (type) => {
    setMutationType(type);
    modalRef.current.open();
  };

  const isDisabled =
    isUpdatingReadInfo ||
    isUpdatingRecruit ||
    isUpdatingReadVote ||
    isUpdatingApply ||
    isClosingInfo ||
    isClosingRecruit ||
    isClosingVote ||
    isReopeningInfo ||
    isReopeningRecruit ||
    isReopeningVote;

  const isAuthorisedToEdit = ability.can(
    "update",
    subject("Document", document),
  );

  const isAuthorisedToReopen = ability.can(
    "reopen",
    subject("Document", document),
  );

  const isInAudience = document.audience.some(
    (person) => person.id === currentUserId,
  );

  const didNotRead = getDidNotRead(document.audience, currentUserId);

  const didNotApplied =
    document.type === "recruitment" &&
    !didNotRead &&
    !document.appliedFor?.some((applicant) => currentUserId === applicant.id);

  const isCloseable = getIsCloseable(document);

  return (
    <div className="span-2 button-part">
      <StyledButton
        onClick={exportHandler}
        disabled={isDisabled}
        title="Bejegyzés kimenetei"
      >
        <SaveIcon />
        {isDisabled ? "MENTÉS..." : "KIMENET"}
      </StyledButton>
      {isAuthorisedToEdit && !document.isClosed && (
        <StyledButton
          onClick={editHandler}
          disabled={isDisabled}
          title="Bejegyzés szerkesztése"
        >
          <WriteIcon />
          SZERKESZTÉS
        </StyledButton>
      )}
      {document.isClosed && isAuthorisedToReopen && (
        <StyledButton
          onClick={reopenHandler}
          disabled={isDisabled}
          title="Bejegyzés újranyitása"
        >
          <WriteIcon />
          ÚJRANYITÁS
        </StyledButton>
      )}
      {isAuthorisedToEdit && isCloseable && (
        <StyledButton
          onClick={() => confirmHandler("close")}
          disabled={isDisabled}
          title="Bejegyzés lezárása"
        >
          <CloseIcon />
          LEZÁRÁS
        </StyledButton>
      )}
      {isInAudience && didNotRead && (
        <StyledButton
          onClick={() => confirmHandler("read")}
          disabled={isDisabled}
          title="Bejegyzés megjelölése olvasottként"
        >
          <CheckedIcon />
          {isDisabled ? "MENTÉS..." : "MEGISMERTEM"}
        </StyledButton>
      )}
      {isInAudience && didNotApplied && (
        <StyledButton
          onClick={() => confirmHandler("apply")}
          disabled={isUpdatingApply}
          title="Toborzásra jelentkezés"
        >
          <StarIcon />
          {isDisabled ? "MENTÉS..." : "JELENTKEZEM"}
        </StyledButton>
      )}
      <Modal
        ref={modalRef}
        type="confirm"
        handleConfirm={() => getHandler(mutationType)}
      >
        <StyledParagraph $fontsize="2cqw">
          {confirmMessages[mutationType]}
        </StyledParagraph>
      </Modal>
    </div>
  );
};

/* ----------------------------- */
/* EXPORTS                       */
/* ----------------------------- */
export default ButtonSection;
