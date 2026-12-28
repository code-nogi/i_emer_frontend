/* ----------------------------- */
/* IMPORTS                       */
/* ----------------------------- */
import RadioInput from "./RadioInput";
import TextInput from "./TextInput";
import SelectInput from "./SelectInput";
import GroupSelectInput from "./GroupSelectInput";
import { getFullName } from "../../utilities/helperfunctions.jsx";

/* ----------------------------- */
/* COMPONENT                     */
/* ----------------------------- */
const BasicInfoFormSection = ({
  isCreatingMode,
  currentuserId,
  responsibleOptionArray,
  audienceGroups,
  users,
}) => {
  return (
    <>
      <RadioInput
        legendText="Mód"
        hookFormKey="mode"
        optionArray={
          isCreatingMode
            ? [{ id: "create", name: "Létrehozás" }]
            : [{ id: "edit", name: "Szerkesztés" }]
        }
        labelTextBuilder={(mode) => mode.name}
      />
      <TextInput
        legendText="Cím"
        placeholderText="A bejegyzés címe"
        hookFormKey="title"
        validation={{
          required: "A cím megadása kötelező.",
          maxLength: {
            value: 100,
            message: "A cím legfeljebb 100 karakter lehet.",
          },
        }}
      />
      <SelectInput
        legendText="Felelős"
        defaultValue={currentuserId}
        hookFormKey="responsible"
        optionArray={responsibleOptionArray}
        optionTextBuilder={(user) => `${getFullName(user)} - ${user.position}`}
      />
      <GroupSelectInput
        legendText="Címzettek"
        hookFormKey="audienceGroup"
        groups={audienceGroups}
        customFieldKey="customaudience"
        customArray={users}
        customTextBuilder={(user) => getFullName(user)}
      />
    </>
  );
};

/* ----------------------------- */
/* EXPORTS                       */
/* ----------------------------- */
export default BasicInfoFormSection;
