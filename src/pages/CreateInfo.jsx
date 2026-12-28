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
import { useCreateInfo, useUpdateInfo } from "../features/useInfo";
import { useAbility } from "../features/authentication/AbilityContext";
import LocalLoader from "../ui/LocalLoader";
import QueryError from "../ui/QueryError";
import Modal from "../ui/Modal";
import { StyledForm, StyledButton } from "../ui/StyledComponents";
import BasicInfoFormSection from "../ui/FormComponents/BasicInfoFormSection";
import UniqueInfoFormSection from "../ui/FormComponents/UniqueInfoFormSection";
import DescriptionAndAttachmentFormSection from "../ui/FormComponents/DescriptionAndAttachmentFormSection";
import SaveIcon from "../icons/SaveIcon";
import { toArray } from "../utilities/helperfunctions.jsx";

/* ----------------------------- */
/* COMPONENT                     */
/* ----------------------------- */
const CreateInfo = () => {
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
    isLoadingConstant: isLoadingTopics,
    error: getTopicsError,
    constant: topics,
  } = useGetConstant("topics");

  const {
    isLoadingConstant: isLoadingUsergroups,
    error: getUsergroupError,
    constant: usergroups,
  } = useGetConstant("usergroups");

  const location = useLocation();
  const infoToEdit = location.state;

  let isLoading =
    isLoadingLoggedInUser ||
    isLoadingUsers ||
    isLoadingTopics ||
    isLoadingUsergroups;

  const loadError =
    getLoggedInUserError ||
    getUsersError ||
    getTopicsError ||
    getUsergroupError;

  const methods = useForm();
  const { reset, trigger, getValues } = methods;

  const modalRef = useRef(null);

  useEffect(() => {
    if (isLoading || loadError) return;
    reset(
      infoToEdit
        ? {
            mode: "edit",
            title: infoToEdit.title,
            responsible: infoToEdit.responsible,
            cooperatives: infoToEdit.cooperatives,
            audienceGroup: infoToEdit.audienceGroup,
            customaudience:
              infoToEdit.audienceGroup === "custom"
                ? infoToEdit.audience.map((audience) => audience.id)
                : [],
            topics: infoToEdit.topics,
            description: infoToEdit.description,
          }
        : {
            mode: "create",
          },
    );
  }, [isLoading, loadError, infoToEdit, reset]);

  const { create, isCreating } = useCreateInfo();
  const { update, isUpdating } = useUpdateInfo();
  const ability = useAbility();

  if (isLoading) return <LocalLoader />;
  if (loadError)
    return <QueryError error={loadError} subject="A lekérdezések" />;

  const isCreatingMode = Boolean(!infoToEdit);
  const userTopicKeys = Object.keys(topics).filter((key) =>
    topics[key].authors.includes(loggedInUser.role),
  );
  const isCommander = ability.can("assign", "Responsible");

  const handleOpenConfirm = async () => {
    if (infoToEdit?.isClosed) return;
    const isValid = await trigger();
    if (isValid) modalRef.current.open();
  };

  const handleConfirm = () => {
    const formData = getValues();
    const data = new FormData();
    data.append("type", "information");
    data.append("title", formData.title);
    data.append("description", formData.description);
    data.append("responsible", formData.responsible);
    data.append("audienceGroup", formData.audienceGroup);
    toArray(formData.cooperatives).forEach((id) =>
      data.append("cooperatives", id),
    );
    toArray(formData.topics).forEach((key) => data.append("topics", key));
    toArray(formData.customaudience).forEach((id) =>
      data.append("customaudience", id),
    );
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
          { formData: data, infoId: infoToEdit._id },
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
        <UniqueInfoFormSection
          userTopicKeys={userTopicKeys}
          topics={topics}
          users={users}
        />
        <DescriptionAndAttachmentFormSection
          existingFiles={infoToEdit?.attachments}
        />
        <StyledButton
          type="button"
          onClick={handleOpenConfirm}
          disabled={isCreating || isUpdating}
          title="Információ mentése"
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
export default CreateInfo;
