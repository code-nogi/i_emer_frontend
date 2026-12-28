/* ----------------------------- */
/* IMPORTS                       */
/* ----------------------------- */
import { useFormContext } from "react-hook-form";
import {
  StyledFieldset,
  StyledCheckboxLabel,
  StyledRadioButton,
} from "../StyledComponents";

/* ----------------------------- */
/* COMPONENT                     */
/* ----------------------------- */
const RadioInput = ({
  legendText,
  hookFormKey,
  optionArray,
  labelTextBuilder,
  templatecolumns = "repeat(2, 1fr)",
}) => {
  const { register } = useFormContext();

  return (
    <StyledFieldset $templatecolumns={templatecolumns}>
      <legend>{legendText}</legend>
      {optionArray.map((element) => (
        <StyledCheckboxLabel key={element.id}>
          {labelTextBuilder(element)}
          <StyledRadioButton
            id={element.id}
            value={element.value ?? element.id}
            {...register(hookFormKey)}
          ></StyledRadioButton>
        </StyledCheckboxLabel>
      ))}
    </StyledFieldset>
  );
};

/* ----------------------------- */
/* EXPORTS                       */
/* ----------------------------- */
export default RadioInput;
