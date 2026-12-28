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
const GroupCheckboxInput = ({
  legendText,
  hookFormKey,
  groupKeys,
  groups,
  columnspan = "auto",
}) => {
  const { register } = useFormContext();

  return (
    <StyledFieldset $templatecolumns="repeat(4, 1fr)" $columnspan={columnspan}>
      <legend>{legendText}</legend>
      {groupKeys.map((groupKey) => (
        <StyledCheckboxLabel key={groupKey}>
          {groups[groupKey].name}
          <StyledCheckbox
            id={groupKey}
            value={groupKey}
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
export default GroupCheckboxInput;
