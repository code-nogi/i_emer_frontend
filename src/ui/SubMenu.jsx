/* ----------------------------- */
/* IMPORTS                       */
/* ----------------------------- */
import { StyledSubMenu, StyledNavLink } from "../ui/StyledComponents";

/* ----------------------------- */
/* COMPONENT                     */
/* ----------------------------- */
const SubMenu = ({ menuOptions }) => {
  return (
    <StyledSubMenu>
      {menuOptions.map((menuOption) => (
        <StyledNavLink
          key={menuOption.text}
          to={menuOption.path}
          end
          $size="2.5cqw"
          $padding="0 0 1cqw 0"
          $shadowdir="0 1cqw"
        >
          <li>
            {menuOption.icon}
            {menuOption.text}
          </li>
        </StyledNavLink>
      ))}
    </StyledSubMenu>
  );
};

/* ----------------------------- */
/* EXPORTS                       */
/* ----------------------------- */
export default SubMenu;
