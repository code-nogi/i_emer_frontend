/* ----------------------------- */
/* IMPORTS                       */
/* ----------------------------- */
import { useFormContext } from "react-hook-form";
import {
  StyledFieldset,
  StyledTimeInput,
  StyledError,
} from "../StyledComponents";

/* ----------------------------- */
/* COMPONENT                     */
/* ----------------------------- */
const TimeInput = ({ legendText, hookFormKey, validation = {} }) => {
  const { register, getFieldState, formState } = useFormContext();
  const { error } = getFieldState(hookFormKey, formState);

  return (
    <StyledFieldset>
      <legend>{legendText}</legend>
      <StyledTimeInput {...register(hookFormKey, validation)} />
      {error && <StyledError>{error.message}</StyledError>}
    </StyledFieldset>
  );
};

/* ----------------------------- */
/* EXPORTS                       */
/* ----------------------------- */
export default TimeInput;
