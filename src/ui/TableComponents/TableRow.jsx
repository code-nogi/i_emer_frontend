/* ----------------------------- */
/* IMPORTS                       */
/* ----------------------------- */
import { useNavigate } from "react-router";
import {
  StyledButton,
  StyledParagraph,
  StyledGridContainer,
} from "../StyledComponents";
import {
  getDidNotRead,
  getDidApply,
  getDidVote,
} from "../../utilities/helperfunctions.jsx";
import SaveIcon from "../../icons/SaveIcon";
import CheckedIcon from "../../icons/CheckedIcon";
import StarIcon from "../../icons/StarIcon";
import LikeIcon from "../../icons/LikeIcon";
import EyeIcon from "../../icons/EyeIcon";
import CloseIcon from "../../icons/CloseIcon.jsx";

/* ----------------------------- */
/* COMPONENT                     */
/* ----------------------------- */
const TableRow = ({
  document,
  currentuserId,
  listedDatas,
  needStatus = true,
  needExport = true,
}) => {
  const navigate = useNavigate();

  let didNotRead;
  let didApply;
  let didVote;
  let didClose;

  if (needStatus) {
    didNotRead = getDidNotRead(document.audience, currentuserId);
    didApply = getDidApply(document, currentuserId);
    didVote = getDidVote(document, currentuserId);
    didClose = document.isClosed;
  }

  const openHandler = () => {
    document.type
      ? navigate(`/read/${document._id}`, { state: { type: document.type } })
      : navigate(`/read/${document.commentAnchor}`, {
          state: { type: document.commentAnchorType },
        });
  };

  const exportHandler = () => {
    navigate(`/export/${document._id}`, { state: { type: document.type } });
  };

  return (
    <>
      {listedDatas.map((data, index) => (
        <StyledParagraph
          key={`${document._id}-${index}`}
          $fontsize="1cqw"
          $lineheight="1.7cqw"
          $textalign="start"
        >
          {data}
        </StyledParagraph>
      ))}
      {needStatus && (
        <StyledGridContainer $templatecolumns="repeat(2,1fr)">
          {didClose ? (
            <CloseIcon />
          ) : (
            <>
              {!didNotRead && <CheckedIcon />}
              {didApply && <StarIcon />}
              {didVote && <LikeIcon />}
            </>
          )}
        </StyledGridContainer>
      )}
      <StyledButton
        onClick={openHandler}
        $display="inline-block"
        $padding="0"
        $size="1.7"
        title="Bejegyzés megnyitása"
      >
        <EyeIcon />
      </StyledButton>
      {needExport && (
        <StyledButton
          onClick={exportHandler}
          $display="inline-block"
          $padding="0"
          $size="1.7"
          title="Bejegyzés kimenetei"
        >
          <SaveIcon />
        </StyledButton>
      )}
    </>
  );
};

/* ----------------------------- */
/* EXPORTS                       */
/* ----------------------------- */
export default TableRow;
