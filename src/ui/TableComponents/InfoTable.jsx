/* ----------------------------- */
/* IMPORTS                       */
/* ----------------------------- */
import { useSearchParams } from "react-router";
import { useQueries } from "@tanstack/react-query";
import { StyledTable } from "../StyledComponents";
import TableHeader from "./TableHeader";
import TableRow from "./TableRow";
import QuestionIcon from "../../icons/QuestionIcon";
import CheckedIcon from "../../icons/CheckedIcon";
import CommentIcon from "../../icons/CommentIcon";
import {
  getDocumentTypeIcon,
  getFullName,
  getDayNumberFromDate,
  filterDocuments,
  sortDocuments,
} from "../../utilities/helperfunctions.jsx";
import { getCommentNumberByAnchor } from "../../services/apiComment";

/* ----------------------------- */
/* CONSTANTS                     */
/* ----------------------------- */
const filterHandlers = {
  keywordsearch: (document, values) => {
    const keyword = values[0].toLowerCase();
    return (
      document.title.toLowerCase().includes(keyword) ||
      document.description.toLowerCase().includes(keyword)
    );
  },
  authorsearch: (document, values) =>
    !values[0] || document.author === values[0],
  responsiblesearch: (document, values) =>
    !values[0] || document.responsible === values[0],
  createdAtStart: (document, values) =>
    !values[0] || new Date(document.createdAt) >= new Date(values[0]),
  createdAtEnd: (document, values) =>
    !values[0] || new Date(document.createdAt) <= new Date(values[0]),
  updatedAtStart: (document, values) =>
    !values[0] || new Date(document.updatedAt) >= new Date(values[0]),
  updatedAtEnd: (document, values) =>
    !values[0] || new Date(document.updatedAt) <= new Date(values[0]),
  topics: (document, values) => {
    if (document.type !== "information") return true;
    const selectedTopics = values.flatMap((value) => value.split(","));
    return selectedTopics.some((topic) => document.topics.includes(topic));
  },
};
const columnHeaders = [
  {
    sortKey: "type",
    text: <QuestionIcon />,
    convertToCompare: (data) => String(data.type),
    listedData: (document) => getDocumentTypeIcon(document.type),
  },
  {
    sortKey: "title",
    text: "Cím",
    convertToCompare: (data) => String(data.title),
    listedData: (document) => document.title,
  },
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
    convertToCompare: (data) => getFullName(data.authorDetails),
    listedData: (document) => getFullName(document.authorDetails, false),
  },
  {
    sortKey: "responsible",
    text: "Felelős",
    convertToCompare: (data) => getFullName(data.responsibleDetails),
    listedData: (document) => getFullName(document.responsibleDetails, false),
  },
  {
    sortKey: "knownNumber",
    text: <CheckedIcon />,
    convertToCompare: (data) =>
      data.audience.filter((audience) => audience.checkTime).length,
    listedData: (document) =>
      `${document.audience.filter((audience) => audience.checkTime).length} / ${document.audienceDetails.length}`,
  },
  {
    sortKey: "commentNumber",
    text: <CommentIcon />,
    convertToCompare: (data) => data.commentNumber,
    listedData: (document) => document.commentNumber,
  },
  "",
  "",
  "",
];

/* ----------------------------- */
/* COMPONENT                     */
/* ----------------------------- */
const InfoTable = ({
  documents,
  currentuserId,
  defaultSortKey = "title-asc",
  noBorder = false,
}) => {
  const [searchParams] = useSearchParams();

  //documents kiegészítés commentNumber értékekkel
  const commentNumberQueries = useQueries({
    queries: documents.map((document) => ({
      queryKey: ["commentNumber", document._id],
      queryFn: () => getCommentNumberByAnchor(document._id),
    })),
  });
  const documentsWithCommentNumber = documents.map((document, index) => ({
    ...document,
    commentNumber: commentNumberQueries[index].data ?? 0,
  }));

  //FILTERING
  const filterValues = [...searchParams].filter(([key]) => key !== "sort");
  const filteredDocuments = filterDocuments(
    documentsWithCommentNumber,
    filterValues,
    filterHandlers,
  );

  //SORTING
  const sortValue = searchParams.get("sort") || defaultSortKey;
  const sortedDocuments = sortDocuments(
    filteredDocuments,
    sortValue,
    columnHeaders,
  );

  return (
    <StyledTable
      $templatecolumns="0.4fr 1.5fr 0.7fr 0.9fr 1.5fr 1.5fr 0.4fr 0.4fr 0.4fr 0.18fr 0.18fr"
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
        />
      ))}
    </StyledTable>
  );
};

/* ----------------------------- */
/* EXPORTS                       */
/* ----------------------------- */
export default InfoTable;
