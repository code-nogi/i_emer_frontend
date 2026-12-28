/* ----------------------------- */
/* IMPORTS                       */
/* ----------------------------- */
import RadioInput from "./RadioInput";
import TimeInput from "./TimeInput";
import OptionInput from "./OptionInput";
import { StyledButton } from "../StyledComponents";
import AddIcon from "../../icons/AddIcon";
import RemoveIcon from "../../icons/RemoveIcon";

/* ----------------------------- */
/* COMPONENT                     */
/* ----------------------------- */
const VotingFormSection = ({
  canSecret,
  optionFields,
  addHandler,
  removeHandler,
}) => {
  return (
    <>
      <RadioInput
        legendText="A szavazás eredményének láthatósága"
        hookFormKey="publicity"
        optionArray={[
          { id: "public", name: "Nyilvános", value: true },
          { id: "confidential", name: "Bizalmas", value: false },
        ]}
        labelTextBuilder={(mode) => mode.name}
      />
      {canSecret && (
        <RadioInput
          legendText="A szavazók láthatósága"
          hookFormKey="isSecret"
          optionArray={[
            { id: "open", name: "Látható", value: false },
            { id: "secret", name: "Titkos", value: true },
          ]}
          labelTextBuilder={(mode) => mode.name}
        />
      )}
      <TimeInput
        legendText="Határidő"
        hookFormKey="deadline"
        validation={{
          required: "A határidő megadása kötelező.",
          validate: (value) =>
            new Date(value) > new Date() ||
            "A határidő jövőbeli időpont legyen.",
        }}
      />
      {optionFields.map((field, index) => (
        <OptionInput
          key={field.id}
          legendText={`Válaszlehetőség#${index + 1}`}
          placeholderText={`Válasz#${index + 1} szövege`}
          hookFormKey={`options.${index}.value`}
          validation={{ required: "A válaszlehetőség megadása kötelező." }}
        >
          <StyledButton
            type="button"
            className="basic"
            onClick={() => removeHandler(index)}
            $display="inline-block"
            $width="3cqw"
          >
            <RemoveIcon />
          </StyledButton>
        </OptionInput>
      ))}
      <StyledButton type="button" onClick={addHandler}>
        <AddIcon />
        <p>VÁLASZLEHETŐSÉG HOZZÁADÁSA</p>
      </StyledButton>
    </>
  );
};

/* ----------------------------- */
/* EXPORTS                       */
/* ----------------------------- */
export default VotingFormSection;
