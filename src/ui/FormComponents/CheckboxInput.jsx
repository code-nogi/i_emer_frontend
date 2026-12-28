/* ----------------------------- */
/* IMPORTS                       */
/* ----------------------------- */
import { useFormContext } from "react-hook-form";
import {
  StyledFieldset,
  StyledCheckboxLabel,
  StyledCheckbox,
} from "../StyledComponents";

/* ----------------------------- */
/* COMPONENT                     */
/* ----------------------------- */
const CheckboxInput = ({
  legendText,
  hookFormKey,
  optionArray,
  labelTextBuilder,
}) => {
  const { register } = useFormContext();

  return (
    <StyledFieldset $templatecolumns="repeat(2, 1fr)">
      <legend>{legendText}</legend>
      {optionArray.map((element) => (
        <StyledCheckboxLabel key={element.id}>
          {labelTextBuilder(element)}
          <StyledCheckbox
            id={element.id}
            value={element.id}
            {...register(hookFormKey)}
          ></StyledCheckbox>
        </StyledCheckboxLabel>
      ))}
    </StyledFieldset>
  );
};

/* ----------------------------- */
/* EXPORTS                       */
/* ----------------------------- */
export default CheckboxInput;
