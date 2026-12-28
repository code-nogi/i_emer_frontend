/* ----------------------------- */
/* IMPORTS                       */
/* ----------------------------- */
import { useRef, useState } from "react";
import { subject } from "@casl/ability";
import { useAbility } from "../../features/authentication/AbilityContext.jsx";
import { useUpdateVoting } from "../../features/useVote";
import { StyledButton, StyledVerticalContainer } from "../StyledComponents";
import {
  getFullName,
  getDidNotRead,
} from "../../utilities/helperfunctions.jsx";
import OptionSelector from "./OptionSelector";
import Details from "../Details";
import Modal from "../Modal";
import LikeIcon from "../../icons/LikeIcon";

/* ----------------------------- */
/* COMPONENT                     */
/* ----------------------------- */
const VotingSection = ({ vote, currentUserId }) => {
  const { updateVote, isUpdatingVote } = useUpdateVoting();
  const ability = useAbility();
  const modalRef = useRef(null);
  const [selectedOption, setSelectedOption] = useState("");

  const confirmHandler = (option) => {
    setSelectedOption(option);
    modalRef.current.open();
  };

  const votingHandler = () => {
    updateVote({ voteId: vote._id, selectedOption });
  };

  const didNotRead = getDidNotRead(vote.audience, currentUserId);

  const didNotVoted =
    !didNotRead &&
    !vote.optionsAndVotes.some((entry) =>
      entry.votes.some((voteEntry) => voteEntry.id === currentUserId),
    );

  const isAuthorOrResponsible = ability.can(
    "update",
    subject("Document", vote),
  );

  return (
    <>
      <h4>SZAVAZATOK:</h4>
      <p>{vote.publicity ? "Nyilvánosak" : "Bizalmasak"}</p>
      <h4>SZAVAZÓK:</h4>
      <p>{vote.isSecret ? "Nem nyilvánosak" : "Láthatóak"}</p>
      <h4 className="span-2">SZAVAZÁS:</h4>
      {!didNotRead && (
        <StyledVerticalContainer className="span-2">
          {vote.optionsAndVotes.map((option) => (
            <OptionSelector key={option.option} optionText={option.option}>
              {didNotVoted ? (
                <StyledButton
                  type="button"
                  className="basic"
                  onClick={() => confirmHandler(option.option)}
                  disabled={isUpdatingVote}
                  title="Szavazás erre a lehetőségre"
                  $display="inline-block"
                >
                  <LikeIcon />
                </StyledButton>
              ) : vote.publicity || isAuthorOrResponsible ? (
                <Details summaryText={option.votes.length}>
                  <ul>
                    {isAuthorOrResponsible || !vote.isSecret ? (
                      option.voterDetails?.map((actualVoter) => (
                        <li key={actualVoter.id}>{getFullName(actualVoter)}</li>
                      ))
                    ) : (
                      <li key="secretVote">
                        Nem nyilvános.{" "}
                        {option.votes.some(
                          (voteEntry) => voteEntry.id === currentUserId,
                        ) && "Te erre szavaztál."}
                      </li>
                    )}
                  </ul>
                </Details>
              ) : (
                "Nem nyilvános"
              )}
            </OptionSelector>
          ))}
        </StyledVerticalContainer>
      )}
      <Modal ref={modalRef} type="confirm" handleConfirm={votingHandler}>
        <h3>{`Biztosan erre szavazol: ${selectedOption}?`}</h3>
      </Modal>
    </>
  );
};

/* ----------------------------- */
/* EXPORTS                       */
/* ----------------------------- */
export default VotingSection;
