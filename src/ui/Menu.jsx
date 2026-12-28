/* ----------------------------- */
/* IMPORTS                       */
/* ----------------------------- */
import { StyledList, StyledNavLink } from "./StyledComponents";
import HomeIcon from "../icons/HomeIcon";
import EyeIcon from "../icons/EyeIcon";
import WriteIcon from "../icons/WriteIcon";
import SaveIcon from "../icons/SaveIcon";
import SettingsIcon from "../icons/SettingsIcon";

/* ----------------------------- */
/* COMPONENT                     */
/* ----------------------------- */
const Menu = () => {
  return (
    <nav>
      <StyledList>
        <StyledNavLink to="/">
          <li>
            <HomeIcon />
            FŐOLDAL
          </li>
        </StyledNavLink>
        <StyledNavLink to="/read">
          <li>
            <EyeIcon />
            OLVASÁS
          </li>
        </StyledNavLink>
        <StyledNavLink to="/create">
          <li>
            <WriteIcon />
            BEJEGYZÉS
          </li>
        </StyledNavLink>
        <StyledNavLink to="/export">
          <li>
            <SaveIcon />
            KIMENET
          </li>
        </StyledNavLink>
        <StyledNavLink to="/settings">
          <li>
            <SettingsIcon />
            BEÁLLÍTÁS
          </li>
        </StyledNavLink>
      </StyledList>
    </nav>
  );
};

/* ----------------------------- */
/* EXPORTS                       */
/* ----------------------------- */
export default Menu;
