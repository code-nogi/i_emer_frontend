/* ----------------------------- */
/* IMPORTS                       */
/* ----------------------------- */
import { useSearchParams } from "react-router";
import SortDownIcon from "../../icons/SortDownIcon";
import SortUpIcon from "../../icons/SortUpIcon";

/* ----------------------------- */
/* COMPONENT                     */
/* ----------------------------- */
const SortButton = ({ sortKey, defaultSortKey }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const currentSort = searchParams.get("sort") || defaultSortKey;
  const [currentSortKey, currentDirection] = currentSort.split("-");
  const isActive = sortKey === currentSortKey;

  const handleSort = () => {
    const nextDirection =
      isActive && currentDirection === "asc" ? "desc" : "asc";
    searchParams.set("sort", `${sortKey}-${nextDirection}`);
    setSearchParams(searchParams);
  };

  return (
    <button className={isActive ? "active" : ""} onClick={handleSort}>
      {isActive && currentDirection === "desc" ? (
        <SortDownIcon />
      ) : (
        <SortUpIcon />
      )}
    </button>
  );
};

/* ----------------------------- */
/* EXPORTS                       */
/* ----------------------------- */
export default SortButton;
