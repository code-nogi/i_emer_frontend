/* ----------------------------- */
/* IMPORTS                       */
/* ----------------------------- */
import { Outlet } from "react-router";
import SubMenu from "../ui/SubMenu";
import InfoIcon from "../icons/InfoIcon";
import GroupIcon from "../icons/GroupIcon";
import DiagramIcon from "../icons/DiagramIcon";

/* ----------------------------- */
/* COMPONENT                     */
/* ----------------------------- */
const Create = () => {
  const menuOptions = [
    { path: "info", icon: <InfoIcon />, text: "INFORMÁCIÓ" },
    { path: "recruitment", icon: <GroupIcon />, text: "TOBORZÁS" },
    { path: "vote", icon: <DiagramIcon />, text: "SZAVAZÁS" },
  ];

  return (
    <>
      <SubMenu menuOptions={menuOptions} />
      <main>
        <Outlet />
      </main>
    </>
  );
};

/* ----------------------------- */
/* EXPORTS                       */
/* ----------------------------- */
export default Create;
