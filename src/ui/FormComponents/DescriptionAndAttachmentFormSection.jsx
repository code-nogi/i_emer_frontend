/* ----------------------------- */
/* IMPORTS                       */
/* ----------------------------- */
import TextAreaInput from "./TextAreaInput";
import FileInput from "./FileInput";

/* ----------------------------- */
/* COMPONENT                     */
/* ----------------------------- */
const DescriptionAndAttachmentFormSection = ({ existingFiles }) => {
  return (
    <>
      <TextAreaInput
        legendText="Leírás"
        hookFormKey="description"
        placeholderText="A bejegyzés szövege"
        validation={{ required: "A leírás megadása kötelező." }}
      />
      <FileInput
        legendText="Csatolmány"
        hookFormKey="attachments"
        existingFiles={existingFiles}
      />
    </>
  );
};

/* ----------------------------- */
/* EXPORTS                       */
/* ----------------------------- */
export default DescriptionAndAttachmentFormSection;
