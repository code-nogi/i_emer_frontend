/* ----------------------------- */
/* IMPORTS                       */
/* ----------------------------- */
import RadioInput from "./RadioInput";
import TimeInput from "./TimeInput";

/* ----------------------------- */
/* COMPONENT                     */
/* ----------------------------- */
const UniqueRecruitFormSection = () => {
  return (
    <>
      <RadioInput
        legendText="Jelentkezés nyilvánossága"
        hookFormKey="publicity"
        optionArray={[
          { id: "public", name: "Nyilvános", value: true },
          { id: "confidential", name: "Bizalmas", value: false },
        ]}
        labelTextBuilder={(mode) => mode.name}
      />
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
    </>
  );
};

/* ----------------------------- */
/* EXPORTS                       */
/* ----------------------------- */
export default UniqueRecruitFormSection;
