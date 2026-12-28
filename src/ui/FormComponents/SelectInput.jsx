/* ----------------------------- */
/* IMPORTS                       */
/* ----------------------------- */
import { useFormContext } from "react-hook-form";
import { StyledFieldset, StyledSelect } from "../StyledComponents";

/* ----------------------------- */
/* COMPONENT                     */
/* ----------------------------- */
const SelectInput = ({
  legendText,
  defaultValue,
  hookFormKey,
  optionArray,
  optionTextBuilder,
}) => {
  const { register } = useFormContext();

  return (
    <StyledFieldset>
      <legend>{legendText}</legend>
      <StyledSelect
        defaultValue={defaultValue && defaultValue}
        {...register(hookFormKey)}
      >
        {optionArray.map((option) => (
          <option key={option.id} value={option.value ?? option.id}>
            {optionTextBuilder(option)}
          </option>
        ))}
      </StyledSelect>
    </StyledFieldset>
  );
};

/* ----------------------------- */
/* EXPORTS                       */
/* ----------------------------- */
export default SelectInput;
