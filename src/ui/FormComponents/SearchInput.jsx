/* ----------------------------- */
/* IMPORTS                       */
/* ----------------------------- */
import { useFormContext } from "react-hook-form";
import { StyledFieldset, StyledSearchInput } from "../StyledComponents";

/* ----------------------------- */
/* COMPONENT                     */
/* ----------------------------- */
const SearchInput = ({ legendText, placeholderText, hookFormKey }) => {
  const { register } = useFormContext();

  return (
    <StyledFieldset>
      <legend>{legendText}</legend>
      <StyledSearchInput
        placeholder={placeholderText}
        {...register(hookFormKey)}
      />
    </StyledFieldset>
  );
};

/* ----------------------------- */
/* EXPORTS                       */
/* ----------------------------- */
export default SearchInput;
