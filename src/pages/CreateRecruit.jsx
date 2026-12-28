/* ----------------------------- */
/* IMPORTS                       */
/* ----------------------------- */
import { useEffect, useRef } from "react";
import { useNavigate, useLocation } from "react-router";
import { useForm, FormProvider } from "react-hook-form";
import {
  useGetUsers,
  useGetCurrentUser,
} from "../features/authentication/useUser";
import { useGetConstant } from "../features/useConstant";
import { useCreateRecruit, useUpdateRecruit } from "../features/useRecruit";
import { useAbility } from "../features/authentication/AbilityContext";
import LocalLoader from "../ui/LocalLoader";
import QueryError from "../ui/QueryError";
import Modal from "../ui/Modal";
import { StyledForm, StyledButton } from "../ui/StyledComponents";
import BasicInfoFormSection from "../ui/FormComponents/BasicInfoFormSection";
import UniqueRecruitFormSection from "../ui/FormComponents/UniqueRecruitFormSection";
import DescriptionAndAttachmentFormSection from "../ui/FormComponents/DescriptionAndAttachmentFormSection";
import SaveIcon from "../icons/SaveIcon";
import { toArray, toDatetimeLocal } from "../utilities/helperfunctions.jsx";

/* ----------------------------- */
/* COMPONENT                     */
/* ----------------------------- */
const CreateRecruit = () => {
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
  const recruitToEdit = location.state;

  const methods = useForm();
  const { reset, trigger, getValues } = methods;

  const modalRef = useRef(null);

  useEffect(() => {
    if (isLoading || loadError) return;
    reset(
      recruitToEdit
        ? {
            mode: "edit",
            publicity: recruitToEdit.publicity.toString(),
            title: recruitToEdit.title,
            responsible: recruitToEdit.responsible,
            audienceGroup: recruitToEdit.audienceGroup,
            customaudience:
              recruitToEdit.audienceGroup === "custom"
                ? recruitToEdit.audience.map((audience) => audience.id)
                : [],
            deadline: toDatetimeLocal(recruitToEdit.deadline),
            description: recruitToEdit.description,
          }
        : {
            mode: "create",
          },
    );
  }, [isLoading, loadError, recruitToEdit, reset]);

  const { create, isCreating } = useCreateRecruit();
  const { update, isUpdating } = useUpdateRecruit();
  const ability = useAbility();

  if (isLoading) return <LocalLoader />;
  if (loadError)
    return <QueryError error={loadError} subject="A lekérdezések" />;

  const isCreatingMode = Boolean(!recruitToEdit);
  const isCommander = ability.can("assign", "Responsible");

  const handleOpenConfirm = async () => {
    if (recruitToEdit?.isClosed) return;
    const isValid = await trigger();
    if (isValid) modalRef.current.open();
  };

  const handleConfirm = () => {
    const formData = getValues();
    const data = new FormData();
    data.append("type", "recruitment");
    data.append("publicity", formData.publicity);
    data.append("title", formData.title);
    data.append("responsible", formData.responsible);
    data.append("audienceGroup", formData.audienceGroup);
    toArray(formData.customaudience).forEach((id) =>
      data.append("customaudience", id),
    );
    data.append("deadline", formData.deadline);
    data.append("description", formData.description);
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
          { formData: data, recruitId: recruitToEdit._id },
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
        <UniqueRecruitFormSection />
        <DescriptionAndAttachmentFormSection
          existingFiles={recruitToEdit?.attachments}
        />
        <StyledButton
          type="button"
          onClick={handleOpenConfirm}
          disabled={isCreating || isUpdating}
          title="Toborzás mentése"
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
export default CreateRecruit;
