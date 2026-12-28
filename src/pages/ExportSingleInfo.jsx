/* ----------------------------- */
/* IMPORTS                       */
/* ----------------------------- */
import { useState } from "react";
import { pdf } from "@react-pdf/renderer";
import { useParams, useLocation, useNavigate } from "react-router";
import { subject } from "@casl/ability";
import { useAbility } from "../features/authentication/AbilityContext";
import { useGetCurrentUser } from "../features/authentication/useUser";
import { useGetInfoById } from "../features/useInfo";
import { useGetRecruitById } from "../features/useRecruit";
import { useGetVoteById } from "../features/useVote";
import { useGetConstant } from "../features/useConstant";
import { useGetCommentsByAnchor } from "../features/useComment";
import {
  StyledVerticalContainer,
  StyledGridContainer,
  StyledButton,
  StyledHeading,
} from "../ui/StyledComponents";
import LocalLoader from "../ui/LocalLoader";
import QueryError from "../ui/QueryError";
import ExportSingleHeader from "../ui/ExportComponents/ExportSingleHeader";
import {
  FullReportPdf,
  KnownReportPdf,
  ApplyReportPdf,
  VotingReportPdf,
} from "../ui/ExportComponents/PdfReportFactory";
import SaveIcon from "../icons/SaveIcon";
import BackwardIcon from "../icons/BackwardIcon";
import { getDateTime, getFullName } from "../utilities/helperfunctions.jsx";

/* ----------------------------- */
/* COMPONENT                     */
/* ----------------------------- */
const ExportSingleInfo = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const documentType = location.state?.type;

  const {
    isLoadingCurrentUser,
    user: currentUser,
    error: getCurrentUserError,
  } = useGetCurrentUser();

  const {
    isLoadingInfo,
    error: infoLoadError,
    info,
  } = useGetInfoById(id, !documentType || documentType === "information");

  const {
    isLoadingRecruit,
    error: recruitLoadError,
    recruit,
  } = useGetRecruitById(id, !documentType || documentType === "recruitment");

  const {
    isLoadingVote,
    error: voteLoadError,
    vote,
  } = useGetVoteById(id, !documentType || documentType === "vote");

  const {
    isLoadingConstant,
    error: topicsError,
    constant: topics,
  } = useGetConstant("topics");
  const { comments } = useGetCommentsByAnchor(id);
  const ability = useAbility();

  const [isExporting, setIsExporting] = useState(false);

  const actualDocument = info || recruit || vote;

  const typeLoadError = !documentType
    ? infoLoadError && recruitLoadError && voteLoadError
    : documentType === "information"
      ? infoLoadError
      : documentType === "recruitment"
        ? recruitLoadError
        : voteLoadError;

  const typeIsLoading = !documentType
    ? isLoadingInfo && isLoadingRecruit && isLoadingVote
    : documentType === "information"
      ? isLoadingInfo
      : documentType === "recruitment"
        ? isLoadingRecruit
        : isLoadingVote;

  const loadError = typeLoadError || topicsError || getCurrentUserError;

  const isLoading =
    !loadError && (typeIsLoading || isLoadingConstant || isLoadingCurrentUser);

  if (isLoading)
    return (
      <>
        <div></div>
        <LocalLoader />
      </>
    );
  if (loadError) return <QueryError error={loadError} subject="A bejegyzés" />;

  const isAuthorOrResponsible = ability.can(
    "update",
    subject("Document", actualDocument),
  );

  const handleExport = async (reportType) => {
    setIsExporting(true);
    try {
      let blob;
      switch (reportType) {
        case "fullReport":
          blob = await pdf(
            <FullReportPdf
              document={actualDocument}
              topics={topics}
              comments={comments}
              currentUsername={getFullName(currentUser)}
              isAuthorOrResponsible={isAuthorOrResponsible}
            />,
          ).toBlob();
          break;
        case "knownReport":
          blob = await pdf(
            <KnownReportPdf
              document={actualDocument}
              topics={topics}
              currentUsername={getFullName(currentUser)}
            />,
          ).toBlob();
          break;
        case "applyReport":
          blob = await pdf(
            <ApplyReportPdf
              document={actualDocument}
              comments={comments}
              currentUsername={getFullName(currentUser)}
              isAuthorOrResponsible={isAuthorOrResponsible}
            />,
          ).toBlob();
          break;
        case "votingReport":
          blob = await pdf(
            <VotingReportPdf
              document={actualDocument}
              comments={comments}
              currentUsername={getFullName(currentUser)}
              isAuthorOrResponsible={isAuthorOrResponsible}
            />,
          ).toBlob();
          break;
      }
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${actualDocument.id}_report_${getDateTime(Date.now()).replaceAll(". ", "_")}.pdf`;
      link.click();
      URL.revokeObjectURL(url);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <main className="span-2">
      <StyledButton
        type="button"
        $size="1.5"
        $align="end"
        onClick={() => navigate(-1)}
        title="Vissza az előző oldalra"
      >
        <BackwardIcon />
        VISSZA
      </StyledButton>
      <StyledVerticalContainer
        $align="stretch"
        $boxshadow="0 0 0.8cqw var(--color-dark)"
        $borderradius="0.5cqw"
        $padding="0.5cqw"
      >
        <StyledGridContainer
          $templatecolumns="20cqw auto"
          $justify="start"
          $gap="0.5cqw"
        >
          <StyledHeading
            className="span-2"
            $fontsize="2.5cqw"
            $lineheight="3cqw"
            $textalign="center"
            $padding="0.5cqw"
            $width="stretch"
          >
            EGYEDI BEJEGYZÉS JELENTÉSEK
          </StyledHeading>
          <ExportSingleHeader document={actualDocument} />
          <h4>TELJES JELENTÉS:</h4>
          <StyledButton
            type="button"
            onClick={() => handleExport("fullReport")}
            disabled={isExporting}
            $size="1.8"
          >
            <SaveIcon />
            <p>{isExporting ? "MENTÉS..." : "PDF MENTÉSE"}</p>
          </StyledButton>
          <h4>MEGISMERÉS JELENTÉS:</h4>
          <StyledButton
            type="button"
            onClick={() => handleExport("knownReport")}
            disabled={isExporting}
            $size="1.8"
          >
            <SaveIcon />
            <p>{isExporting ? "MENTÉS..." : "PDF MENTÉSE"}</p>
          </StyledButton>
          {actualDocument.type === "recruitment" && (
            <>
              <h4>JELENTKEZÉS JELENTÉS:</h4>
              <StyledButton
                type="button"
                onClick={() => handleExport("applyReport")}
                disabled={isExporting}
                $size="1.8"
              >
                <SaveIcon />
                <p>{isExporting ? "MENTÉS..." : "PDF MENTÉSE"}</p>
              </StyledButton>
            </>
          )}
          {actualDocument.type === "vote" && (
            <>
              <h4>SZAVAZÁS JELENTÉS:</h4>
              <StyledButton
                type="button"
                onClick={() => handleExport("votingReport")}
                disabled={isExporting}
                $size="1.8"
              >
                <SaveIcon />
                <p>{isExporting ? "MENTÉS..." : "PDF MENTÉSE"}</p>
              </StyledButton>
            </>
          )}
        </StyledGridContainer>
      </StyledVerticalContainer>
    </main>
  );
};

/* ----------------------------- */
/* EXPORTS                       */
/* ----------------------------- */
export default ExportSingleInfo;
