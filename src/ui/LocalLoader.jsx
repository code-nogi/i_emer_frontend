/* ----------------------------- */
/* IMPORTS                       */
/* ----------------------------- */
import { StyledLocalLoader } from "./StyledComponents";
import LoaderIcon from "../icons/LoaderIcon";

/* ----------------------------- */
/* COMPONENT                     */
/* ----------------------------- */
const LocalLoader = ({ flexdirection, svgwidth, size }) => {
  return (
    <StyledLocalLoader
      $flexdirection={flexdirection}
      $svgwidth={svgwidth}
      $size={size}
    >
      <LoaderIcon />
      <h3>BETÖLTÉS...</h3>
    </StyledLocalLoader>
  );
};

/* ----------------------------- */
/* EXPORTS                       */
/* ----------------------------- */
export default LocalLoader;
