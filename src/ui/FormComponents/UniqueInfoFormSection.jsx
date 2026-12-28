/* ----------------------------- */
/* IMPORTS                       */
/* ----------------------------- */
import CheckboxInput from "./CheckboxInput";
import GroupCheckboxInput from "./GroupCheckboxInput";
import { getFullName } from "../../utilities/helperfunctions.jsx";

/* ----------------------------- */
/* COMPONENT                     */
/* ----------------------------- */
const UniqueInfoFormSection = ({ userTopicKeys, topics, users }) => {
  return (
    <>
      <CheckboxInput
        legendText="Együttműködők"
        hookFormKey="cooperatives"
        optionArray={users}
        labelTextBuilder={(user) => getFullName(user)}
      />
      <GroupCheckboxInput
        legendText="Témák"
        hookFormKey="topics"
        groupKeys={userTopicKeys}
        groups={topics}
      />
    </>
  );
};

/* ----------------------------- */
/* EXPORTS                       */
/* ----------------------------- */
export default UniqueInfoFormSection;
