/* ----------------------------- */
/* IMPORTS                       */
/* ----------------------------- */
import { useEffect, useRef } from "react";
import { useNavigation } from "react-router";
import { StyledDialog } from "./StyledComponents";
import LoaderIcon from "../icons/LoaderIcon";

/* ----------------------------- */
/* COMPONENT                     */
/* ----------------------------- */
const GlobalLoader = () => {
  const dialogRef = useRef(null);
  const navigation = useNavigation();

  useEffect(() => {
    const appLoader = dialogRef.current;
    if (!appLoader) return;
    const shouldBeOpen = navigation.state !== "idle";
    if (shouldBeOpen && !appLoader.open) {
      appLoader.showModal();
    } else if (!shouldBeOpen && appLoader.open) {
      appLoader.close();
    }
  }, [navigation.state]);

  const handleCancel = (event) => {
    event.preventDefault();
  };

  return (
    <StyledDialog
      ref={dialogRef}
      onCancel={handleCancel}
      $width="min(80vw, 25rem)"
      $background="transparent"
    >
      <LoaderIcon />
      <h3>BETÖLTÉS...</h3>
    </StyledDialog>
  );
};

/* ----------------------------- */
/* EXPORTS                       */
/* ----------------------------- */
export default GlobalLoader;
