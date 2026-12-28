/* ----------------------------- */
/* IMPORTS                       */
/* ----------------------------- */
import { API_ORIGIN } from "./fetchfactory.mjs";
import AnonymousIcon from "../icons/avatars/AnonymousIcon";
import BobaFettIcon from "../icons/avatars/BobaFettIcon";
import DevilIcon from "../icons/avatars/DevilIcon";
import GhostIcon from "../icons/avatars/GhostIcon";
import GladiatorIcon from "../icons/avatars/GladiatorIcon";
import KnightIcon from "../icons/avatars/KnightIcon";
import NinjaIcon from "../icons/avatars/NinjaIcon";
import SkullIcon from "../icons/avatars/SkullIcon";
import StormtrooperIcon from "../icons/avatars/StormtrooperIcon";
import VikingIcon from "../icons/avatars/VikingIcon";
import WerewolfIcon from "../icons/avatars/WerewolfIcon";
import ZombieIcon from "../icons/avatars/ZombieIcon";
import InfoIcon from "../icons/InfoIcon";
import GroupIcon from "../icons/GroupIcon";
import DiagramIcon from "../icons/DiagramIcon";

/* ----------------------------- */
/* CONSTANTS                     */
/* ----------------------------- */
const USER_ICONS = {
  anonym: AnonymousIcon,
  bobaFett: BobaFettIcon,
  devil: DevilIcon,
  ghost: GhostIcon,
  gladiator: GladiatorIcon,
  knight: KnightIcon,
  ninja: NinjaIcon,
  skull: SkullIcon,
  stormtrooper: StormtrooperIcon,
  viking: VikingIcon,
  werewolf: WerewolfIcon,
  zombie: ZombieIcon,
};

/* ----------------------------- */
/* HELPERFUNCTIONS               */
/* ----------------------------- */
const getUserIcon = (iconKey, iconColor) => {
  const Icon = USER_ICONS[iconKey] || USER_ICONS.skull;
  return <Icon color={iconColor || "#000000"} />;
};

const getDocumentTypeIcon = (type) => {
  switch (type) {
    case "information":
      return <InfoIcon />;
    case "recruitment":
      return <GroupIcon />;
    case "vote":
      return <DiagramIcon />;
  }
};

const getAttachmentUrl = (attachmentPath) => `${API_ORIGIN}${attachmentPath}`;

const getFullName = (user, isUpperCase = true) => {
  const fullName = `${user.lastname} ${user.firstname}${user.middlename ? " " + user.middlename : ""}${user.rank ? " " + user.rank + "." : ""}`;
  return isUpperCase ? fullName.toUpperCase() : fullName;
};

const toArray = (value) => {
  if (Array.isArray(value)) return value;
  if (
    value === undefined ||
    value === null ||
    value === "" ||
    typeof value === "boolean"
  ) {
    return [];
  }
  return [value];
};

const toDatetimeLocal = (isoString) => {
  const date = new Date(isoString);
  const pad = (n) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
};

const getDate = (ISODate) => {
  const date = new Date(ISODate);
  const year = date.getFullYear().toString();
  const month = (date.getMonth() + 1).toString().padStart(2, "0");
  const day = date.getDate().toString().padStart(2, "0");
  return `${year}. ${month}. ${day}.`;
};

const getDateTime = (ISODate) => {
  const date = new Date(ISODate);
  const year = date.getFullYear().toString();
  const month = (date.getMonth() + 1).toString().padStart(2, "0");
  const day = date.getDate().toString().padStart(2, "0");
  const hour = date.getHours().toString().padStart(2, "0");
  const minute = date.getMinutes().toString().padStart(2, "0");
  return `${year}. ${month}. ${day}. ${hour}${minute}Z`;
};

const getIsWithinDeadline = (deadline) => {
  return new Date(deadline) > Date.now();
};

const getIsWithinOneWeek = (deadline) => {
  const deadlineDate = new Date(deadline);
  const oneWeekFromNow = Date.now() + 7 * 24 * 60 * 60 * 1000;
  return deadlineDate > Date.now() && deadlineDate <= oneWeekFromNow;
};

const getDayNumberFromDate = (date) => {
  const dayNumber = Math.floor(
    (Date.now() - new Date(date)) / 1000 / 60 / 60 / 24,
  );
  return `${dayNumber} napja`;
};

const getDidNotRead = (audienceArray, currentUserId) => {
  return audienceArray.some(
    (audience) => currentUserId === audience.id && !audience.checkTime,
  );
};

const getDidApply = (document, currentUserId) => {
  if (document.type !== "recruitment") return false;
  return document.appliedFor?.some(
    (applicant) => currentUserId === applicant.id,
  );
};

const getDidVote = (document, currentUserId) => {
  if (document.type !== "vote") return false;
  return document.optionsAndVotes?.some((entry) =>
    entry.votes?.some((voteEntry) => voteEntry.id === currentUserId),
  );
};

const getIsCloseable = (document) => {
  const fullRead =
    document.audience.filter((person) => person.checkTime).length ===
    document.audience.length;
  const isExpired =
    document.type === "information" || !getIsWithinDeadline(document.deadline);
  return !document.isClosed && fullRead && isExpired;
};

const sortDocuments = (documents, sortValue, columnHeaders) => {
  const [field, direction] = sortValue.split("-");
  const sortKeyObject = columnHeaders.find((item) => item.sortKey === field);
  if (!sortKeyObject) return [...documents];

  const compareValues = (a, b) => {
    if (direction === "desc") [a, b] = [b, a];
    const valueA = sortKeyObject.convertToCompare(a);
    const valueB = sortKeyObject.convertToCompare(b);
    if (typeof valueA === "string") return valueA.localeCompare(valueB);
    return valueA - valueB;
  };
  return [...documents].sort((a, b) => compareValues(a, b));
};

const filterDocuments = (documents, filterValues, filterHandlers) => {
  const groupedValues = filterValues.reduce((groups, [key, value]) => {
    if (!value) return groups;
    if (!groups[key]) groups[key] = [];
    groups[key].push(value);
    return groups;
  }, {});
  return documents.filter((document) =>
    Object.entries(groupedValues).every(([key, values]) => {
      const matches = filterHandlers[key];
      return matches ? matches(document, values) : true;
    }),
  );
};

const toIcsDateTime = (isoString) =>
  new Date(isoString).toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";

// Az iCalendar formátum a vessőt, pontosvesszőt, backslash-t és sortörést
// escape-eli - enélkül pl. egy vesszőt tartalmazó cím/leírás elronthatja a
// VEVENT mező-felsorolását.
const escapeIcsText = (text) =>
  text
    .replace(/\\/g, "\\\\")
    .replace(/,/g, "\\,")
    .replace(/;/g, "\\;")
    .replace(/\n/g, "\\n");

// A document paramétert itt nem lehetne "document"-nek hívni, mert a
// függvény törzsében a globális DOM document-re is szükség van a letöltést
// kiváltó <a> elem létrehozásához.
const createCalendarEvent = (targetDocument) => {
  const icsContent = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//i-emer//HU",
    "BEGIN:VEVENT",
    `UID:${targetDocument._id}@i-emer`,
    `DTSTAMP:${toIcsDateTime(new Date())}`,
    `DTSTART:${toIcsDateTime(targetDocument.deadline)}`,
    `SUMMARY:${escapeIcsText(targetDocument.title)}`,
    `DESCRIPTION:${escapeIcsText(targetDocument.description)}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([icsContent], { type: "text/calendar" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${targetDocument.title.replace(/[\\/:*?"<>|]/g, "_")}.ics`;
  link.click();
  URL.revokeObjectURL(url);
};

/* ----------------------------- */
/* EXPORTS                       */
/* ----------------------------- */
export {
  USER_ICONS,
  getUserIcon,
  getDocumentTypeIcon,
  getAttachmentUrl,
  getFullName,
  toArray,
  toDatetimeLocal,
  getDate,
  getDateTime,
  getIsWithinDeadline,
  getIsWithinOneWeek,
  getDayNumberFromDate,
  getDidNotRead,
  getDidApply,
  getDidVote,
  getIsCloseable,
  sortDocuments,
  filterDocuments,
  createCalendarEvent,
};
