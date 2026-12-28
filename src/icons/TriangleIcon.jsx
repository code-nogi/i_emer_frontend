/* ----------------------------- */
/* COMPONENT                     */
/* ----------------------------- */
const TriangleIcon = ({ className }) => {
  return (
    <svg
      fill="currentColor"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <g transform="rotate(90 12 12)">
        <path d="M21,21H3L12,3Z" />
      </g>
    </svg>
  );
};

/* ----------------------------- */
/* EXPORTS                       */
/* ----------------------------- */
export default TriangleIcon;
