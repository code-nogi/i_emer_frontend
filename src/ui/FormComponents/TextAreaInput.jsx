/* ----------------------------- */
/* IMPORTS                       */
/* ----------------------------- */
import { useFormContext } from "react-hook-form";
import {
  StyledFieldset,
  StyledTextArea,
  StyledError,
} from "../StyledComponents";

/* ----------------------------- */
/* COMPONENT                     */
/* ----------------------------- */
const TextAreaInput = ({
  legendText,
  hookFormKey,
  placeholderText,
  validation = {},
}) => {
  const { register, getFieldState, formState } = useFormContext();
  const { error } = getFieldState(hookFormKey, formState);

  return (
    <StyledFieldset>
      <legend>{legendText}</legend>
      <StyledTextArea
        placeholder={placeholderText}
        {...register(hookFormKey, validation)}
      />
      {error && <StyledError>{error.message}</StyledError>}
    </StyledFieldset>
  );
};

/* ----------------------------- */
/* EXPORTS                       */
/* ----------------------------- */
export default TextAreaInput;
