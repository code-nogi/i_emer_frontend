/* ----------------------------- */
/* IMPORTS                       */
/* ----------------------------- */
import { subject } from "@casl/ability";
import { useAbility } from "../../features/authentication/AbilityContext.jsx";
import { getFullName } from "../../utilities/helperfunctions.jsx";
import Details from "../Details";

/* ----------------------------- */
/* COMPONENT                     */
/* ----------------------------- */
const ApplySection = ({ recruit }) => {
  const ability = useAbility();

  const isAuthorOrResponsible = ability.can(
    "update",
    subject("Document", recruit),
  );

  return (
    <>
      <h4>JELENTKEZÉS:</h4>
      <p>{recruit.publicity ? "Nyilvános" : "Bizalmas"}</p>
      <h4>JELENTKEZTEK:</h4>
      {recruit.publicity || isAuthorOrResponsible ? (
        <Details summaryText={recruit.appliedFor.length}>
          <ul>
            {recruit.appliedForDetails.map((applicant) => (
              <li key={applicant.id} className="grid">
                {getFullName(applicant)}
              </li>
            ))}
          </ul>
        </Details>
      ) : (
        "Nem nyilvános"
      )}
    </>
  );
};

/* ----------------------------- */
/* EXPORTS                       */
/* ----------------------------- */
export default ApplySection;
