/* ----------------------------- */
/* IMPORTS                       */
/* ----------------------------- */
import { useEffect } from "react";
import { useForm, FormProvider } from "react-hook-form";
import { useCreateComment, useUpdateComment } from "../../features/useComment";
import {
  StyledForm,
  StyledFieldset,
  StyledTextArea,
  StyledButton,
} from "../StyledComponents";
import FileInput from "../FormComponents/FileInput";
import SaveIcon from "../../icons/SaveIcon";

/* ----------------------------- */
/* COMPONENT                     */
/* ----------------------------- */
const CommentForm = ({ commentMode }) => {
  const methods = useForm();
  const { register, handleSubmit, reset } = methods;

  useEffect(() => {
    if (commentMode.mode === "edit")
      reset({
        commentText: commentMode.commentToEdit.commentText,
      });
  }, [commentMode, reset]);

  const { create, isCreating } = useCreateComment();
  const { update, isUpdating } = useUpdateComment();

  const onSubmit = (formData) => {
    const data = new FormData();
    //A hozzászólás szerkesztése
    if (commentMode.mode === "edit") {
      data.append("commentText", formData.commentText);
      if (formData.commentAttachments?.length) {
        Array.from(formData.commentAttachments).forEach((file) =>
          data.append("commentAttachments", file),
        );
      }
      // Jelzi a backendnek, hogy a meglévő csatolmányokat törölni kell -
      // lásd FileInput.jsx: handleDeleteFiles.
      if (formData.commentAttachmentsRemoved) {
        data.append("commentAttachmentsRemoved", "true");
      }
      update(
        { formData: data, commentId: commentMode.commentToEdit._id },
        { onSuccess: () => reset(formData) },
      );
      //Új hozzászólás
    } else {
      data.append("commentAnchor", commentMode.anchor);
      data.append("commentAnchorType", commentMode.anchorType);
      if (commentMode.parent) data.append("commentParent", commentMode.parent);
      data.append("commentText", formData.commentText);
      if (formData.commentAttachments?.length) {
        Array.from(formData.commentAttachments).forEach((file) =>
          data.append("commentAttachments", file),
        );
      }
      create(data, { onSuccess: () => reset() });
    }
  };

  return (
    <FormProvider {...methods}>
      <StyledForm onSubmit={handleSubmit(onSubmit)}>
        <StyledFieldset>
          <legend>{commentMode.legend}</legend>
          <StyledTextArea
            rows="3"
            placeholder="A hozzászólás szövege"
            {...register("commentText")}
          />
          <FileInput
            legendText="Csatolmány"
            hookFormKey="commentAttachments"
            existingFiles={
              commentMode.mode === "edit"
                ? commentMode.commentToEdit.commentAttachments
                : undefined
            }
          />
          <StyledButton
            type="submit"
            disabled={isCreating || isUpdating}
            $size="1.5"
            title="Hozzászólás mentése"
          >
            <SaveIcon />
            {isCreating || isUpdating ? "MENTÉS..." : "MENTÉS"}
          </StyledButton>
        </StyledFieldset>
      </StyledForm>
    </FormProvider>
  );
};

/* ----------------------------- */
/* EXPORTS                       */
/* ----------------------------- */
export default CommentForm;
