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
const OptionInput = ({
  legendText,
  placeholderText,
  hookFormKey,
  validation = {},
  children,
}) => {
  const { register, getFieldState, formState } = useFormContext();
  const { error } = getFieldState(hookFormKey, formState);

  return (
    <StyledFieldset $templatecolumns="auto 3cqw">
      <legend>{legendText}</legend>
      <StyledTextInput
        placeholder={placeholderText}
        {...register(hookFormKey, validation)}
      />
      {children}
      {error && <StyledError>{error.message}</StyledError>}
    </StyledFieldset>
  );
};

/* ----------------------------- */
/* EXPORTS                       */
/* ----------------------------- */
export default OptionInput;
