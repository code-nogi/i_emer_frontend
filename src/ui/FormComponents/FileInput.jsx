/* ----------------------------- */
/* IMPORTS                       */
/* ----------------------------- */
import { useState } from "react";
import { useFormContext } from "react-hook-form";
import {
  StyledGridContainer,
  StyledButton,
  StyledFieldset,
  StyledFileInputLabel,
  StyledFileInput,
} from "../StyledComponents";
import FileIcon from "../../icons/FileIcon";
import DeleteFileIcon from "../../icons/DeleteFileIcon";
import { getAttachmentUrl } from "../../utilities/helperfunctions.jsx";

/* ----------------------------- */
/* COMPONENT                     */
/* ----------------------------- */
// A natív <input type="file"> biztonsági okból sosem tud szerveren már
// tárolt fájlokat "előre kiválasztottként" megjeleníteni - csak az adott
// munkamenetben, helyi gépről újonnan kiválasztott fájlokat tudja kezelni.
// Ezért a már feltöltött csatolmányokat (existingFiles) külön, egyszerű
// linkekként jelenítjük meg, nem a file inputon keresztül.
const FileInput = ({ legendText, hookFormKey, existingFiles }) => {
  const { register, watch, setValue } = useFormContext();
  const files = watch(hookFormKey);
  const fileNames = files?.length
    ? Array.from(files).map((file) => file.name)
    : [];

  // A meglévő fájlok törlésének szándékát a form saját, külön mezőjébe
  // (${hookFormKey}Removed) írjuk - ezt az onSubmit tudja kiolvasni, és
  // jelezheti a backend felé, hogy a korábbi csatolmányokat el kell
  // távolítani. A lokális state csak a vizuális eltüntetésért felel.
  const [existingFilesRemoved, setExistingFilesRemoved] = useState(false);

  const handleDeleteFiles = () => {
    setExistingFilesRemoved(true);
    setValue(`${hookFormKey}Removed`, true);
  };

  return (
    <StyledFieldset className={hookFormKey.startsWith("comment") && "basic"}>
      <legend>{legendText}</legend>
      {existingFiles?.length > 0 && !existingFilesRemoved && (
        <StyledGridContainer
          $templatecolumns="3cqw auto"
          $justify="start"
          $gap="0.5cqw"
        >
          <StyledButton
            type="button"
            className="basic"
            $display="inline-block"
            $padding="0"
            $size="3cqw"
            onClick={handleDeleteFiles}
            title="Fájlok törlése"
          >
            <DeleteFileIcon />
          </StyledButton>
          <ul>
            {existingFiles.map((attachmentPath) => (
              <li key={attachmentPath.split(/[\\/]/).pop()}>
                <a href={getAttachmentUrl(attachmentPath)}>
                  {attachmentPath.split(/[\\/]/).pop()}
                </a>
              </li>
            ))}
          </ul>
        </StyledGridContainer>
      )}
      <StyledFileInputLabel htmlFor={hookFormKey} title="Fájlok csatolása">
        <FileIcon />
        {fileNames.length > 0 ? fileNames.join(", ") : ""}
      </StyledFileInputLabel>
      <StyledFileInput id={hookFormKey} multiple {...register(hookFormKey)} />
    </StyledFieldset>
  );
};

/* ----------------------------- */
/* EXPORTS                       */
/* ----------------------------- */
export default FileInput;
