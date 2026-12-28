/* ----------------------------- */
/* IMPORTS                       */
/* ----------------------------- */
import { useEffect } from "react";
import { useForm, FormProvider } from "react-hook-form";
import {
  StyledVerticalContainer,
  StyledHeading,
  StyledForm,
} from "./StyledComponents";
import Details from "./Details";
import RadioInput from "./FormComponents/RadioInput";
import InfoTable from "./TableComponents/InfoTable";
import CommentTable from "./TableComponents/CommentTable";

/* ----------------------------- */
/* COMPONENT                     */
/* ----------------------------- */
const DashboardField = ({
  headingText,
  documents,
  currenUserId,
  isComments,
}) => {
  const methods = useForm();
  const { watch, reset } = methods;

  useEffect(() => {
    if (!isComments) return;
    reset({ commenthistory: "5" });
  }, [isComments, reset]);

  const commentHistoryDays = Number(watch("commenthistory"));
  const listedDocuments = isComments
    ? documents.filter(
        (comment) =>
          Date.now() - new Date(comment.updatedAt) <=
          commentHistoryDays * 24 * 60 * 60 * 1000,
      )
    : documents;

  return (
    <StyledVerticalContainer
      $align="stretch"
      $boxshadow="0 0 0.8cqw var(--color-dark)"
      $borderradius="0.5cqw"
      $padding="1cqw"
    >
      <StyledHeading $textalign="start">{headingText}</StyledHeading>
      {isComments && (
        <FormProvider {...methods}>
          <StyledForm>
            <RadioInput
              legendText="Hozzászólás történet"
              hookFormKey="commenthistory"
              optionArray={[
                { id: "last5", name: "5 nap", value: 5 },
                { id: "last15", name: "15 nap", value: 15 },
                { id: "last30", name: "30 nap", value: 30 },
                { id: "last60", name: "60 nap", value: 60 },
              ]}
              labelTextBuilder={(interval) => interval.name}
              templatecolumns="repeat(4, 1fr)"
            />
          </StyledForm>
        </FormProvider>
      )}
      <Details summaryText={listedDocuments.length}>
        {isComments ? (
          <CommentTable
            comments={listedDocuments}
            currentuserId={currenUserId}
            noBorder={true}
          />
        ) : documents.length ? (
          <InfoTable
            documents={documents}
            currentuserId={currenUserId}
            noBorder={true}
          />
        ) : null}
      </Details>
    </StyledVerticalContainer>
  );
};

/* ----------------------------- */
/* EXPORTS                       */
/* ----------------------------- */
export default DashboardField;
