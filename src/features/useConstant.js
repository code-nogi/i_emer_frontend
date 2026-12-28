/* ----------------------------- */
/* IMPORTS                       */
/* ----------------------------- */
import { useQuery } from "@tanstack/react-query";
import { getConstant } from "../services/apiConstant";

/* ----------------------------- */
/* QUERY FUNCTIONS               */
/* ----------------------------- */
const useGetConstant = (constantKey) => {
  const {
    isPending: isLoadingConstant,
    data: constant = {},
    error,
  } = useQuery({
    queryKey: ["constant", constantKey],
    queryFn: () => getConstant(constantKey),
  });
  return { isLoadingConstant, error, constant };
};

/* ----------------------------- */
/* EXPORTS                       */
/* ----------------------------- */
export { useGetConstant };
