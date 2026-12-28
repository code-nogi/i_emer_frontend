/* ----------------------------- */
/* IMPORTS                       */
/* ----------------------------- */
import { Outlet } from "react-router";
import { useAbility } from "../features/authentication/AbilityContext";
import SubMenu from "../ui/SubMenu";
import SettingsIcon from "../icons/SettingsIcon";
import UserIcon from "../icons/UserIcon";

/* ----------------------------- */
/* COMPONENT                     */
/* ----------------------------- */
const Settings = () => {
  const ability = useAbility();

  const isAuthorisedToCreate = ability.can("create", "User");

  const menuOptions = [
    {
      path: "/settings/own",
      icon: <SettingsIcon />,
      text: "SAJÁT BEÁLLÍTÁSOK",
    },
    {
      path: "/settings/createuser",
      icon: <UserIcon />,
      text: "ÚJ FELHASZNÁLÓ",
    },
  ];

  return (
    <>
      {isAuthorisedToCreate && <SubMenu menuOptions={menuOptions} />}
      <main className={isAuthorisedToCreate ? "" : "span-2"}>
        <Outlet />
      </main>
    </>
  );
};

/* ----------------------------- */
/* EXPORTS                       */
/* ----------------------------- */
export default Settings;
