/* ----------------------------- */
/* IMPORTS                       */
/* ----------------------------- */
import { useSearchParams } from "react-router";
import { StyledTable } from "../StyledComponents";
import TableHeader from "./TableHeader";
import TableRow from "./TableRow";
import {
  getDayNumberFromDate,
  getFullName,
  sortDocuments,
} from "../../utilities/helperfunctions.jsx";

/* ----------------------------- */
/* CONSTANTS                     */
/* ----------------------------- */
const columnHeaders = [
  {
    sortKey: "createdAt",
    text: "Kiadva",
    convertToCompare: (data) => new Date(data.createdAt),
    listedData: (document) => getDayNumberFromDate(document.createdAt),
  },
  {
    sortKey: "updatedAt",
    text: "Frissítve",
    convertToCompare: (data) => new Date(data.updatedAt),
    listedData: (document) => getDayNumberFromDate(document.updatedAt),
  },
  {
    sortKey: "author",
    text: "Szerző",
    convertToCompare: (data) => getFullName(data.commentAuthorDetails),
    listedData: (document) => getFullName(document.commentAuthorDetails, false),
  },
  {
    sortKey: "commentText",
    text: "Szöveg",
    convertToCompare: (data) => data,
    listedData: (document) => document.commentText,
  },
  "",
];

/* ----------------------------- */
/* COMPONENT                     */
/* ----------------------------- */
const CommentTable = ({
  comments,
  currentuserId,
  defaultSortKey = "updatedAt-desc",
  noBorder = false,
}) => {
  const [searchParams] = useSearchParams();

  //SORTING
  const sortValue = searchParams.get("sort") || defaultSortKey;
  const sortedDocuments = sortDocuments(comments, sortValue, columnHeaders);

  return (
    <StyledTable
      $templatecolumns="1.5fr 1.5fr 3fr 7fr 0.38fr"
      $justify="stretch"
      className={noBorder ? "no-border" : ""}
    >
      <TableHeader
        columnheaders={columnHeaders}
        defaultSortKey={defaultSortKey}
      />
      {sortedDocuments.map((document) => (
        <TableRow
          key={document._id}
          document={document}
          currentuserId={currentuserId}
          listedDatas={columnHeaders
            .filter((header) => header.listedData)
            .map((header) => header.listedData(document))}
          needStatus={false}
          needExport={false}
        />
      ))}
    </StyledTable>
  );
};

/* ----------------------------- */
/* EXPORTS                       */
/* ----------------------------- */
export default CommentTable;
