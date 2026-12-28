/* ----------------------------- */
/* IMPORTS                       */
/* ----------------------------- */
import { useEffect, useRef } from "react";
import { useNavigate, useLocation } from "react-router";
import { useForm, FormProvider, useFieldArray } from "react-hook-form";
import {
  useGetUsers,
  useGetCurrentUser,
} from "../features/authentication/useUser";
import { useGetConstant } from "../features/useConstant";
import { useCreateVote, useUpdateVote } from "../features/useVote.js";
import { useAbility } from "../features/authentication/AbilityContext";
import LocalLoader from "../ui/LocalLoader.jsx";
import QueryError from "../ui/QueryError";
import Modal from "../ui/Modal";
import { StyledForm, StyledButton } from "../ui/StyledComponents";
import BasicInfoFormSection from "../ui/FormComponents/BasicInfoFormSection";
import VotingFormSection from "../ui/FormComponents/VotingFormSection.jsx";
import DescriptionAndAttachmentFormSection from "../ui/FormComponents/DescriptionAndAttachmentFormSection";
import SaveIcon from "../icons/SaveIcon";
import { toArray, toDatetimeLocal } from "../utilities/helperfunctions.jsx";

/* ----------------------------- */
/* COMPONENT                     */
/* ----------------------------- */
const CreateVote = () => {
  const navigate = useNavigate();

  const {
    isPending: isLoadingLoggedInUser,
    error: getLoggedInUserError,
    user: loggedInUser,
  } = useGetCurrentUser();

  const {
    isPending: isLoadingUsers,
    error: getUsersError,
    users,
  } = useGetUsers();

  const {
    isLoadingConstant: isLoadingUsergroups,
    error: getUsergroupError,
    constant: usergroups,
  } = useGetConstant("usergroups");

  let isLoading =
    isLoadingLoggedInUser || isLoadingUsers || isLoadingUsergroups;

  const loadError = getLoggedInUserError || getUsersError || getUsergroupError;

  const location = useLocation();
  const voteToEdit = location.state;

  const methods = useForm();
  const { reset, watch, control, trigger, getValues } = methods;

  const modalRef = useRef(null);

  const canSecret = watch("publicity") === "true";

  const {
    fields: optionFields,
    append: appendOption,
    remove: removeOption,
  } = useFieldArray({
    control,
    name: "options",
  });
  const addHandler = () => {
    appendOption({ value: "" });
  };
  const removeHandler = (index) => {
    if (optionFields.length <= 2) return;
    removeOption(index);
  };

  useEffect(() => {
    if (isLoading || loadError) return;
    reset(
      voteToEdit
        ? {
            mode: "edit",
            publicity: voteToEdit.publicity.toString(),
            isSecret: voteToEdit.isSecret.toString(),
            title: voteToEdit.title,
            responsible: voteToEdit.responsible,
            audienceGroup: voteToEdit.audienceGroup,
            customaudience:
              voteToEdit.audienceGroup === "custom"
                ? voteToEdit.audience.map((audience) => audience.id)
                : [],
            deadline: toDatetimeLocal(voteToEdit.deadline),
            description: voteToEdit.description,
            options: voteToEdit.optionsAndVotes.map((option) => ({
              value: option.option,
            })),
          }
        : {
            mode: "create",
            options: [{ value: "" }, { value: "" }],
          },
    );
  }, [isLoading, loadError, voteToEdit, reset]);

  const { create, isCreating } = useCreateVote();
  const { update, isUpdating } = useUpdateVote();
  const ability = useAbility();

  if (isLoading) return <LocalLoader />;
  if (loadError)
    return <QueryError error={loadError} subject="A lekérdezések" />;

  const isCreatingMode = Boolean(!voteToEdit);
  const isCommander = ability.can("assign", "Responsible");

  const handleOpenConfirm = async () => {
    if (voteToEdit?.isClosed) return;
    const isValid = await trigger();
    if (isValid) modalRef.current.open();
  };

  const handleConfirm = () => {
    const formData = getValues();
    const data = new FormData();
    data.append("type", "vote");
    data.append("publicity", formData.publicity);
    data.append("isSecret", formData.isSecret ? formData.isSecret : true);
    data.append("title", formData.title);
    data.append("responsible", formData.responsible);
    data.append("audienceGroup", formData.audienceGroup);
    toArray(formData.customaudience).forEach((id) =>
      data.append("customaudience", id),
    );
    data.append("deadline", formData.deadline);
    data.append("description", formData.description);
    // A FormData minden mezője csak string/Blob lehet - egy objektum-tömböt
    // (pl. [{option: "..."}]) csak JSON-stringgé alakítva lehet átadni,
    // amit a backendnek JSON.parse()-szal kell visszaalakítania.
    const optionsAndVotes = formData.options
      .map((option) => option.value.trim())
      .filter((value) => value !== "")
      .map((option) => ({ option }));
    data.append("optionsAndVotes", JSON.stringify(optionsAndVotes));
    if (formData.attachments?.length) {
      Array.from(formData.attachments).forEach((file) =>
        data.append("attachments", file),
      );
    }
    // Jelzi a backendnek, hogy a meglévő csatolmányokat törölni kell - lásd
    // FileInput.jsx: handleDeleteFiles.
    if (formData.attachmentsRemoved) {
      data.append("attachmentsRemoved", "true");
    }
    formData.mode === "create"
      ? create(data, {
          onSuccess: (newDocument) =>
            navigate(`/read/${newDocument._id}`, {
              state: { type: newDocument.type },
            }),
        })
      : update(
          { formData: data, voteId: voteToEdit._id },
          {
            onSuccess: (updatedDocument) =>
              navigate(`/read/${updatedDocument._id}`, {
                state: { type: updatedDocument.type },
              }),
          },
        );
  };

  return (
    <FormProvider {...methods}>
      <StyledForm onSubmit={(event) => event.preventDefault()}>
        <BasicInfoFormSection
          isCreatingMode={isCreatingMode}
          currentuserId={loggedInUser.id}
          responsibleOptionArray={isCommander ? users : [loggedInUser]}
          audienceGroups={usergroups}
          users={users}
        />
        <DescriptionAndAttachmentFormSection
          existingFiles={voteToEdit?.attachments}
        />
        <VotingFormSection
          canSecret={canSecret}
          optionFields={optionFields}
          addHandler={addHandler}
          removeHandler={removeHandler}
        />
        <StyledButton
          type="button"
          onClick={handleOpenConfirm}
          disabled={isCreating || isUpdating}
          title="Szavazás mentése"
        >
          <SaveIcon />
          <p>{isCreating || isUpdating ? "MENTÉS..." : "MENTÉS"}</p>
        </StyledButton>
      </StyledForm>
      <Modal ref={modalRef} type="confirm" handleConfirm={handleConfirm}>
        <h3>
          {isCreatingMode
            ? "Biztosan létrehozod a bejegyzést?"
            : "Biztosan módosítod a bejegyzést?"}
        </h3>
      </Modal>
    </FormProvider>
  );
};

/* ----------------------------- */
/* EXPORTS                       */
/* ----------------------------- */
export default CreateVote;
