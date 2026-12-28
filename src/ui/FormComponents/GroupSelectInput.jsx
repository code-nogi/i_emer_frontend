/* ----------------------------- */
/* IMPORTS                       */
/* ----------------------------- */
import { useEffect } from "react";
import { useFormContext } from "react-hook-form";
import {
  StyledFieldset,
  StyledSelect,
  StyledCheckboxLabel,
  StyledCheckbox,
} from "../StyledComponents";

/* ----------------------------- */
/* COMPONENT                     */
/* ----------------------------- */
const GroupSelectInput = ({
  legendText,
  defaultValue,
  hookFormKey,
  groups,
  customFieldKey,
  customArray,
  customTextBuilder,
}) => {
  const { register, watch, setValue } = useFormContext();
  const customSelection = watch(hookFormKey) === "custom";

  const groupKeys = Object.keys(groups);
  groupKeys.push("custom");

  // Ha a felhasználó elhagyja az "egyéni kijelölés" állapotot, töröljük a
  // korábban bejelölt custom-mező értékét - react-hook-form ugyanis nem
  // unregisztrálja automatikusan az eltűnő inputokat, a régi kijelölés
  // submitkor tévesen visszakerülne.
  useEffect(() => {
    if (!customSelection) {
      setValue(customFieldKey, []);
    }
  }, [customSelection, customFieldKey, setValue]);

  return (
    <StyledFieldset $templatecolumns="repeat(2, 1fr)">
      <legend>{legendText}</legend>
      <StyledSelect
        defaultValue={defaultValue}
        $columnspan="span 2"
        {...register(hookFormKey)}
      >
        {groupKeys.map((groupKey) => (
          <option key={groupKey} value={groupKey}>
            {groupKey === "custom" ? "egyéni kijelölés" : groups[groupKey].name}
          </option>
        ))}
      </StyledSelect>
      {customSelection &&
        customArray.map((element) => (
          <StyledCheckboxLabel key={element.id}>
            {customTextBuilder(element)}
            <StyledCheckbox
              id={element.id}
              value={element.id}
              {...register(customFieldKey)}
            ></StyledCheckbox>
          </StyledCheckboxLabel>
        ))}
    </StyledFieldset>
  );
};

/* ----------------------------- */
/* EXPORTS                       */
/* ----------------------------- */
export default GroupSelectInput;
