/* ----------------------------- */
/* IMPORTS                       */
/* ----------------------------- */
import { useFormContext } from "react-hook-form";
import {
  StyledFieldset,
  StyledTextInput,
  StyledError,
} from "../StyledComponents";

/* ----------------------------- */
/* COMPONENT                     */
/* ----------------------------- */
const TextInput = ({
  legendText,
  placeholderText,
  hookFormKey,
  validation = {},
}) => {
  const { register, getFieldState, formState } = useFormContext();
  const { error } = getFieldState(hookFormKey, formState);

  return (
    <StyledFieldset>
      <legend>{legendText}</legend>
      <StyledTextInput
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
export default TextInput;
