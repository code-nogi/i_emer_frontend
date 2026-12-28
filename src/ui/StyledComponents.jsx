/* ----------------------------- */
/* IMPORTS                       */
/* ----------------------------- */
import { NavLink } from "react-router";
import styled from "styled-components";

/* ----------------------------- */
/* COMPONENTS                    */
/* ----------------------------- */
const StyledDialog = styled.dialog`
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: ${({ $width }) => $width || "80vw"};
  background: ${({ $background }) =>
    $background || "var(--color-light-half-faded)"};
  overflow: hidden;
  padding: 2cqw;
  border-radius: 0.5cqw;
  box-shadow: 0 0 0.8cqw var(--color-dark);
  &:open {
    display: flex;
    flex-direction: column;
    gap: 1cqw;
  }
  &::backdrop {
    backdrop-filter: blur(3px);
  }
  & svg {
    height: stretch;
  }
  & h3 {
    font-size: min(15cqw, 2.8rem);
    line-height: min(15cqw, 2.8rem);
    text-align: center;
  }
  & button {
    align-self: flex-end;
  }
`;

const StyledLocalLoader = styled.div`
  display: flex;
  flex-direction: ${({ $flexdirection }) => $flexdirection || "column"};
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 100%;
  & svg {
    width: ${({ $svgwidth }) => $svgwidth || "30cqw"};
    height: ${({ $svgwidth }) => $svgwidth || "30cqw"};
  }
  & h3 {
    font-size: ${({ $size }) => $size || "5cqw"};
    line-height: ${({ $size }) => $size || "5cqw"};
    text-align: center;
  }
`;

const StyledAside = styled.aside`
  grid-row: span 2;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  position: sticky;
  top: 0;
  left: 0;
  height: 100vh;
  padding-inline: 2cqw;
  overflow: hidden;
  border-right: 0.3cqw solid var(--color-dark);
  background-color: var(--color-light-faded);
  backdrop-filter: blur(4px);
`;

const StyledSubMenu = styled.div`
  display: flex;
  justify-content: space-evenly;
  align-items: center;
  position: sticky;
  top: 0;
  left: 0;
  padding: 2cqw;
  border-bottom: 0.3cqw solid var(--color-dark);
  background-color: var(--color-light-faded);
  backdrop-filter: blur(5px);
  z-index: 10;
`;

const StyledSearshSection = styled.div`
  display: flex;
  justify-items: center;
  align-items: center;
  padding: 0.5cqw;
  border-radius: 0.5cqw;
  box-shadow: 0 0 0.8cqw var(--color-dark);
`;

const StyledTable = styled.div`
  display: grid;
  grid-template-columns: ${({ $templatecolumns }) =>
    $templatecolumns || "repeat(8, 1fr)"};
  justify-items: ${({ $justify }) => $justify || "center"};
  gap: 0.3cqw;
  width: stretch;
  padding: 0.5cqw;
  border-radius: 0.5cqw;
  box-shadow: 0 0 0.8cqw var(--color-dark);
  &.no-border {
    border: none;
    box-shadow: none;
  }
  & .tableheader {
    display: flex;
    justify-content: center;
    gap: 0.2cqw;
    width: stretch;
    height: stretch;
    border-bottom: 0.1cqw solid var(--color-dark);
    & button {
      background-color: transparent;
      width: 1.5cqw;
      cursor: pointer;
      &.active {
        color: var(--color-green);
      }
    }
    &:has(button.active) p {
      color: var(--color-green);
    }
  }
`;

const StyledButton = styled.button`
  display: ${({ $display }) => $display || "grid"};
  grid-template-columns: ${({ $size }) =>
    $size ? `${$size}cqw auto` : "2.5cqw auto"};
  justify-content: center;
  align-items: center;
  align-self: ${({ $align }) => $align || "auto"};
  justify-self: ${({ $justifyself }) => $justifyself || "auto"};
  gap: 1cqw;
  padding: ${({ $padding }) => $padding || "0.8cqw"};
  font-size: ${({ $size }) => ($size ? `${$size}cqw` : "2.5cqw")};
  line-height: ${({ $size }) => ($size ? `${$size}cqw` : "2.5cqw")};
  width: ${({ $width }) => $width || "fit-content"};
  height: fit-content;
  color: var(--color-dark-half-faded);
  background: var(--color-light);
  box-shadow: 0 0 0.3cqw var(--color-dark-half-faded) inset;
  border-radius: ${({ $size }) => ($size ? `${$size / 5}cqw` : "0.5cqw")};
  transition: var(--transition-duration);
  cursor: pointer;
  &.basic {
    padding: 0.1cqw;
    border-radius: 0.5cqw;
  }
  & svg {
    width: ${({ $size }) => ($size ? `${$size}cqw` : "2.5cqw")};
    transition: var(--transition-duration);
  }
  &:hover {
    box-shadow: none;
    color: var(--color-light);
    background: linear-gradient(
      to top,
      var(--color-grey-half-faded),
      var(--color-dark-half-faded)
    );
    & svg {
      color: var(--color-light);
    }
  }
  &.active {
    color: var(--color-light);
    background: linear-gradient(
      to top,
      var(--color-grey-half-faded),
      var(--color-dark-half-faded)
    );
    box-shadow: none;
    & svg {
      color: var(--color-light);
    }
  }
`;

const StyledVerticalContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: ${({ $align }) => $align || "flex-start"};
  gap: 0.5cqw;
  padding: ${({ $padding }) => $padding || "0"};
  border: ${({ $border }) => $border || "none"};
  border-radius: ${({ $borderradius }) => $borderradius || "none"};
  box-shadow: ${({ $boxshadow }) => $boxshadow || "none"};
  background: ${({ $bgcolor }) => $bgcolor || "transparent"};
`;

const StyledGridContainer = styled.div`
  display: grid;
  grid-template-columns: ${({ $templatecolumns }) =>
    $templatecolumns || "repeat(3, 1fr)"};
  justify-items: ${({ $justify }) => $justify || "center"};
  align-items: ${({ $align }) => $align || "center"};
  gap: ${({ $gap }) => $gap || "0"};
  margin-inline: ${({ $margininline }) => $margininline || "0"};
  width: ${({ $width }) => $width || "auto"};
  & .span-2 {
    grid-column: span 2;
  }
  & .span-3 {
    grid-column: span 3;
  }
`;

const StyledCommentContainer = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  justify-items: start;
  gap: 0.8cqw;
  background-color: white;
  border-radius: 0.5cqw;
  padding: 0.8cqw;
  margin-bottom: 0.5cqw;
  & p,
  & a {
    font-size: 1.5cqw;
    line-height: 1.5cqw;
  }
  & .span-2 {
    grid-column: span 2;
    min-width: 0;
    overflow-wrap: break-word;
  }
  & .comment-button-part {
    display: flex;
    justify-content: end;
    gap: 0.5cqw;
    width: stretch;
  }
`;

const StyledInfoContainer = styled.div`
  display: grid;
  grid-template-columns: 18cqw auto;
  justify-items: start;
  gap: 0.8cqw;
  padding: 0.8cqw;
  border-radius: 0.5cqw;
  box-shadow: 0 0 0.8cqw var(--color-dark);
  font-size: 1.8cqw;
  line-height: 2.2cqw;
  width: stretch;
  & .span-2 {
    grid-column: span 2;
    width: stretch;
    min-width: 0;
    overflow-wrap: break-word;
  }
  & .button-part {
    display: flex;
    justify-content: space-evenly;
  }
  & details li.grid {
    display: grid;
    grid-template-columns: auto 2cqw;
    gap: 0.5cqw;
  }
`;

const StyledLogoContainer = styled(StyledVerticalContainer)`
  align-self: center;
  max-width: 11rem;
  padding-top: 2cqh;
`;

const StyledUserContainer = styled.div`
  display: grid;
  grid-template-columns: 3.3cqw auto;
  gap: 0.5cqw;
  border-left: 0.5cqw solid var(--color-dark);
  padding-left: 0.5cqw;
  & h3 {
    font-size: 1cqw;
  }
  & p {
    font-size: 0.9cqw;
  }
`;

const StyledMainHeader = styled.h1`
  font-size: min(25cqw, 2.8rem);
  line-height: min(25cqw, 2.8rem);
  text-align: center;
  align-self: center;
  color: transparent;
  background-image: url(/txt-bg.svg);
  background-size: 50cqw;
  background-position: center center;
  background-clip: text;
  -webkit-background-clip: text;
`;

const StyledList = styled.ul`
  display: flex;
  flex-direction: ${({ $direction }) => $direction || "column"};
  gap: 1cqw;
`;

const StyledNavLink = styled(NavLink)`
  font-size: ${({ $size }) => $size || "2.7cqw"};
  line-height: ${({ $size }) => $size || "2.7cqw"};
  color: var(--color-dark-faded);
  transition: var(--transition-duration);
  & li {
    display: flex;
    align-items: center;
    gap: 0.3rem;
  }
  & svg {
    width: ${({ $size }) => $size || "2.7cqw"};
    height: ${({ $size }) => $size || "2.7cqw"};
    transition: var(--transition-duration);
    fill: currentColor;
    stroke: currentColor;
    stroke-width: 0;
    stroke-linejoin: round;
    stroke-linecap: round;
  }
  &:hover,
  &:active,
  &.active:link {
    filter: drop-shadow(
      ${({ $shadowdir }) => $shadowdir || "-1cqw 0"} 0.1cqw
        var(--color-dark-half-faded)
    );
    padding: ${({ $padding }) => $padding || "0 0 0 1cqw"};
    color: transparent;
    -webkit-text-stroke: 0.1cqw var(--color-dark);
    & svg {
      color: var(--color-dark);
      fill-opacity: 0;
      stroke-width: 0.08cqw;
    }
  }
`;

const StyledForm = styled.form`
  display: grid;
  grid-template-columns: ${({ $templatecolumns }) => $templatecolumns || "1fr"};
  justify-items: ${({ $justify }) => $justify || "center"};
  gap: ${({ $gap }) => $gap || "1.5cqw"};
  width: stretch;
  & fieldset {
    & * {
      font-size: ${({ $fontsize }) => $fontsize || "1.2cqw"};
      line-height: ${({ $lineheight }) => $lineheight || "1.2cqw"};
    }
  }
`;

const StyledFieldset = styled.fieldset`
  display: grid;
  grid-template-columns: ${({ $templatecolumns }) =>
    $templatecolumns || "repeat(1, 1fr)"};
  gap: 0.3cqw;
  grid-column: ${({ $columnspan }) => $columnspan || "auto"};
  width: stretch;
  padding: 0.5cqw;
  border-radius: 0.5cqw;
  box-shadow: 0 0 0.8cqw var(--color-dark);
  &.basic {
    border: none;
    box-shadow: none;
    & legend {
      display: none;
    }
  }
  & > * {
    padding: 0.5cqw;
    border-radius: 0.5cqw;
    user-select: none;
  }
  & > button {
    width: fit-content;
    justify-self: end;
  }
  & legend {
    width: stretch;
    color: var(--color-light);
    background: linear-gradient(to top, var(--color-grey), var(--color-dark));
  }
`;

const StyledSearchInput = styled.input.attrs(() => ({
  type: "search",
}))`
  -webkit-appearance: none;
  appearance: none;
  width: 100%;
`;

const StyledTextInput = styled.input.attrs(() => ({
  type: "text",
}))``;

const StyledTimeInput = styled.input.attrs(() => ({
  type: "datetime-local",
}))`
  cursor: pointer;
  min-width: 0;
  width: 100%;
`;

const StyledTextArea = styled.textarea.attrs(({ rows = "10" }) => ({
  rows: rows,
}))`
  resize: none;
`;

const StyledSelect = styled.select`
  grid-column: ${({ $columnspan }) => $columnspan || "auto"};
  min-width: 0;
  width: 100%;
`;

const StyledFileInputLabel = styled.label`
  display: grid;
  grid-template-columns: 3cqw auto;
  align-items: center;
  gap: 0.5cqw;
  cursor: pointer;
  & svg {
    padding: 0.1cqw;
    color: var(--color-dark-half-faded);
    background: var(--color-light);
    box-shadow: 0 0 0.3cqw var(--color-dark-half-faded) inset;
    border-radius: 0.5cqw;
    transition: var(--transition-duration);
  }
  &:hover {
    & svg {
      box-shadow: none;
      color: var(--color-light);
      background: linear-gradient(
        to top,
        var(--color-grey-half-faded),
        var(--color-dark-half-faded)
      );
    }
  }
`;

const StyledFileInput = styled.input.attrs(() => ({
  type: "file",
}))`
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  white-space: nowrap;
  border: 0;
  clip-path: inset(50%);
`;

const StyledCheckboxLabel = styled.label`
  display: flex;
  align-items: center;
  white-space: nowrap;
  cursor: pointer;
  &:has(:checked) {
    color: var(--color-light);
    background: linear-gradient(to top, var(--color-grey), var(--color-dark));
  }
`;

const StyledCheckbox = styled.input.attrs(() => ({
  type: "checkbox",
}))`
  visibility: hidden;
`;

const StyledRadioButton = styled.input.attrs(() => ({
  type: "radio",
}))`
  visibility: hidden;
`;

const StyledHeading = styled.h3`
  font-size: ${({ $fontsize }) => $fontsize || "1.8cqw"};
  line-height: ${({ $lineheight }) => $lineheight || "2.2cqw"};
  text-align: ${({ $textalign }) => $textalign || "center"};
  white-space: ${({ $textwrap }) => $textwrap || "nowrap"};
  padding: ${({ $padding }) => $padding || "0"};
  width: ${({ $width }) => $width || "auto"};
  overflow: hidden;
  text-overflow: ellipsis;
`;

const StyledParagraph = styled.p`
  font-size: ${({ $fontsize }) => $fontsize || "1.8cqw"};
  line-height: ${({ $lineheight }) => $lineheight || "2.2cqw"};
  text-align: ${({ $textalign }) => $textalign || "center"};
  white-space: ${({ $textwrap }) => $textwrap || "nowrap"};
  overflow: hidden;
  text-overflow: ellipsis;
  & svg {
    height: ${({ $lineheight }) => $lineheight || "2.2cqw"};
  }
`;

const StyledDetails = styled.details`
  margin-bottom: ${({ $marginbottom }) => $marginbottom || "0"};
  padding: ${({ $padding }) => $padding || "0"};
  overflow: hidden;
  & > summary {
    display: ${({ $display }) => $display || "grid"};
    grid-template-columns: 2.5cqw auto;
    gap: 1cqw;
    padding: ${({ $padding }) => $padding || "0"};
    & p {
      font-size: 1.8cqw;
      line-height: 2.2cqw;
    }
    & * {
      cursor: pointer;
    }
    & > .summary-icon {
      transition: var(--transition-duration);
      color: var(--color-dark-half-faded);
      &:hover {
        color: var(--color-green);
      }
    }
  }
  &:open > summary {
    margin-bottom: 1cqw;
    & > .summary-icon {
      rotate: 90deg;
      color: var(--color-green);
    }
  }
`;

const StyledError = styled.p`
  grid-column: 1 / -1;
  color: var(--color-deep-red);
  font-size: 0.7rem;
  line-height: 1rem;
`;

/* ----------------------------- */
/* EXPORTS                       */
/* ----------------------------- */
export {
  StyledError,
  StyledDialog,
  StyledLocalLoader,
  StyledAside,
  StyledSubMenu,
  StyledSearshSection,
  StyledTable,
  StyledButton,
  StyledVerticalContainer,
  StyledGridContainer,
  StyledCommentContainer,
  StyledInfoContainer,
  StyledLogoContainer,
  StyledUserContainer,
  StyledMainHeader,
  StyledList,
  StyledNavLink,
  StyledForm,
  StyledFieldset,
  StyledSearchInput,
  StyledTextInput,
  StyledTimeInput,
  StyledTextArea,
  StyledSelect,
  StyledFileInput,
  StyledFileInputLabel,
  StyledCheckboxLabel,
  StyledCheckbox,
  StyledRadioButton,
  StyledHeading,
  StyledParagraph,
  StyledDetails,
};
