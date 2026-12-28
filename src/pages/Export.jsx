/* ----------------------------- */
/* IMPORTS                       */
/* ----------------------------- */
import { useState } from "react";
import { useNavigate } from "react-router";
import { useForm, FormProvider } from "react-hook-form";
import { pdf } from "@react-pdf/renderer";
import { useGetInfos } from "../features/useInfo";
import { useGetRecruits } from "../features/useRecruit";
import { useGetVotes } from "../features/useVote";
import { useGetConstant } from "../features/useConstant";
import {
  useGetCurrentUser,
  useGetUsers,
} from "../features/authentication/useUser";
import {
  StyledVerticalContainer,
  StyledGridContainer,
  StyledButton,
  StyledHeading,
  StyledForm,
} from "../ui/StyledComponents";
import LocalLoader from "../ui/LocalLoader";
import QueryError from "../ui/QueryError";
import {
  SummaryReportPdf,
  ClosedReportPdf,
  UnknownReportPdf,
} from "../ui/ExportComponents/PdfReportFactory";
import GroupSelectInput from "../ui/FormComponents/GroupSelectInput";
import SaveIcon from "../icons/SaveIcon";
import EyeIcon from "../icons/EyeIcon";
import toast from "react-hot-toast";
import {
  getDateTime,
  getFullName,
  toArray,
} from "../utilities/helperfunctions.jsx";
import { exportPPT } from "../services/basicApiFunctions.js";

/* ----------------------------- */
/* COMPONENT                     */
/* ----------------------------- */
const Export = () => {
  const navigate = useNavigate();
  const { isLoadingInfos, error: getInfosError, infos } = useGetInfos();
  const {
    isLoadingInfos: isLoadingClosedInfos,
    error: getClosedInfosError,
    infos: closedInfos,
  } = useGetInfos(true);
  const {
    isLoadingRecruits,
    error: getRecruitsError,
    recruits,
  } = useGetRecruits();
  const {
    isLoadingRecruits: isLoadingClosedRecruits,
    error: getClosedRecruitsError,
    recruits: closedRecruits,
  } = useGetRecruits(true);
  const { isLoadingVotes, error: getVotesError, votes } = useGetVotes();
  const {
    isLoadingVotes: isLoadingClosedVotes,
    error: getClosedVotesError,
    votes: closedVotes,
  } = useGetVotes(true);

  const {
    isLoadingConstant,
    error: getTopicsError,
    constant: topics,
  } = useGetConstant("topics");
  const {
    isLoadingConstant: isLoadingUsergroups,
    error: getUsergroupsError,
    constant: usergroups,
  } = useGetConstant("usergroups");
  const {
    isLoadingCurrentUser,
    user: currentUser,
    error: getCurrentUserError,
  } = useGetCurrentUser();
  const {
    isPending: isLoadingUsers,
    error: getUsersError,
    users,
  } = useGetUsers();

  const [isExporting, setIsExporting] = useState(false);
  const methods = useForm();
  const { handleSubmit } = methods;

  const isLoading =
    isLoadingInfos ||
    isLoadingClosedInfos ||
    isLoadingRecruits ||
    isLoadingClosedRecruits ||
    isLoadingVotes ||
    isLoadingClosedVotes ||
    isLoadingConstant ||
    isLoadingUsergroups ||
    isLoadingCurrentUser ||
    isLoadingUsers;
  const loadError =
    getInfosError ||
    getClosedInfosError ||
    getRecruitsError ||
    getClosedRecruitsError ||
    getVotesError ||
    getClosedVotesError ||
    getTopicsError ||
    getUsergroupsError ||
    getCurrentUserError ||
    getUsersError;

  if (isLoading)
    return (
      <>
        <div></div>
        <LocalLoader />
      </>
    );
  if (loadError)
    return <QueryError error={loadError} subject="A bejegyzések listájának" />;

  const documents = [...infos, ...recruits, ...votes];
  const closedDocuments = [...closedInfos, ...closedRecruits, ...closedVotes];

  const handleExport = async (reportType) => {
    setIsExporting(true);
    try {
      let blob;
      switch (reportType) {
        case "summaryReport":
          blob = await pdf(
            <SummaryReportPdf
              documents={documents}
              topics={topics}
              currentUsername={getFullName(currentUser)}
            />,
          ).toBlob();
          break;
        case "closedReport":
          blob = await pdf(
            <ClosedReportPdf
              documents={closedDocuments}
              topics={topics}
              currentUsername={getFullName(currentUser)}
            />,
          ).toBlob();
          break;
        case "unknownReport":
          blob = await pdf(
            <UnknownReportPdf
              documents={documents}
              topics={topics}
              currentUsername={getFullName(currentUser)}
            />,
          ).toBlob();
          break;
      }
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${reportType.toLowerCase()}_${getDateTime(Date.now()).replaceAll(". ", "_")}.pdf`;
      link.click();
      URL.revokeObjectURL(url);
    } finally {
      setIsExporting(false);
    }
  };

  const handleExportPPT = async (formData) => {
    setIsExporting(true);
    try {
      const blob = await exportPPT({
        input: {
          audienceGroup: formData.audienceGroup,
          customaudience: toArray(formData.customaudience),
        },
        subject: "prezentáció",
      });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `daily_briefing_${getDateTime(Date.now()).replaceAll(". ", "_")}.pptx`;
      link.click();
      URL.revokeObjectURL(url);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <main className="span-2">
      <StyledVerticalContainer
        $align="stretch"
        $boxshadow="0 0 0.8cqw var(--color-dark)"
        $borderradius="0.5cqw"
        $padding="0.5cqw"
      >
        <StyledGridContainer
          $templatecolumns="30cqw auto"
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
            BEJEGYZÉSEK ÖSSZESÍTŐ JELENTÉSEI
          </StyledHeading>
          <h4>ÖSSZESÍTŐ JELENTÉS:</h4>
          <StyledButton
            type="button"
            onClick={() => handleExport("summaryReport")}
            disabled={isExporting}
            $size="1.8"
          >
            <SaveIcon />
            <p>{isExporting ? "MENTÉS..." : "PDF MENTÉSE"}</p>
          </StyledButton>
          <h4>LEZÁRT BEJEGYZÉSEK JELENTÉSE:</h4>
          <StyledButton
            type="button"
            onClick={() => handleExport("closedReport")}
            disabled={isExporting}
            $size="1.8"
          >
            <SaveIcon />
            <p>{isExporting ? "MENTÉS..." : "PDF MENTÉSE"}</p>
          </StyledButton>
          <h4>MEGISMERÉS HIÁNYOS JELENTÉS:</h4>
          <StyledButton
            type="button"
            onClick={() => handleExport("unknownReport")}
            disabled={isExporting}
            $size="1.8"
          >
            <SaveIcon />
            <p>{isExporting ? "MENTÉS..." : "PDF MENTÉSE"}</p>
          </StyledButton>
        </StyledGridContainer>
      </StyledVerticalContainer>
      <StyledVerticalContainer
        $align="stretch"
        $boxshadow="0 0 0.8cqw var(--color-dark)"
        $borderradius="0.5cqw"
        $padding="0.5cqw"
      >
        <StyledHeading
          className="span-2"
          $fontsize="2.5cqw"
          $lineheight="3cqw"
          $textalign="center"
          $padding="0.5cqw"
          $width="stretch"
        >
          NAPI TÁJÉKOZTATÓ
        </StyledHeading>
        <p className="span-2">
          Az érintettek kiválasztását követően a rájuk vonatkozó bejegyzésekről
          készít egy PPT előadást.
        </p>
        <FormProvider {...methods}>
          <StyledForm>
            <GroupSelectInput
              legendText="Érintettek"
              hookFormKey="audienceGroup"
              groups={usergroups}
              customFieldKey="customaudience"
              customArray={users}
              customTextBuilder={(user) => getFullName(user)}
            />
            <StyledButton
              type="button"
              onClick={() => handleSubmit(handleExportPPT)()}
              disabled={isExporting}
              $size="1.8"
            >
              <SaveIcon />
              <p>{isExporting ? "MENTÉS..." : "PPT MENTÉSE"}</p>
            </StyledButton>
          </StyledForm>
        </FormProvider>
      </StyledVerticalContainer>
      <StyledVerticalContainer
        $align="stretch"
        $boxshadow="0 0 0.8cqw var(--color-dark)"
        $borderradius="0.5cqw"
        $padding="0.5cqw"
      >
        <StyledGridContainer
          $templatecolumns="30cqw auto"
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
          <p className="span-2">
            Az egyedi bejegyzés jelentések az OLVASÁS menüben a kívánt bejegyzés
            kiválasztását követően a táblázat sorainak végén található BEJEGYZÉS
            KIMENETEI gombra vagy a bejegyzés megnyitását követően a KIMENET
            gombra kattintva érhetőek el.
          </p>
          <h4>BEJEGYZÉS KIVÁLASZTÁSA:</h4>
          <StyledButton
            type="button"
            onClick={() => navigate("../read")}
            $size="1.8"
          >
            <EyeIcon />
            OLVASÁS
          </StyledButton>
        </StyledGridContainer>
      </StyledVerticalContainer>
    </main>
  );
};

/* ----------------------------- */
/* EXPORTS                       */
/* ----------------------------- */
export default Export;
