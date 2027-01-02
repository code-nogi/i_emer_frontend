/*-------------------------------*/
/*MODUL IMPORT                   */
/*-------------------------------*/
//import { API_URL } from "./constants.js";

/*-------------------------------*/
/*FETCH FACTORY                  */
/*-------------------------------*/
// A backend saját originje - a feltöltött fájlok (pl. csatolmányok) és az API
// ehhez képest relatív útvonalon érhetők el.
// Sorrend:
//  1. VITE_API_ORIGIN, ha explicit meg van adva (pl. külön backend-domain);
//  2. dev-ben a külön porton futó backend (localhost:1188);
//  3. prod-build-ben az azonos origin + a Vite base path (pl. /i_emer),
//     így al-útvonalas (cPanel/Passenger) deploy esetén is helyes marad.
const API_ORIGIN =
  import.meta.env.VITE_API_ORIGIN ||
  (import.meta.env.DEV
    ? "http://localhost:1188"
    : window.location.origin + import.meta.env.BASE_URL.replace(/\/$/, ""));
const API_URL = `${API_ORIGIN}/api/v1/`;

const fetchfactory = async ({
  collection,
  updateMode = "",
  method,
  param,
  input,
  subject,
  emptyResult,
}) => {
  let timeoutId;
  try {
    const getOperation = (method) => {
      switch (method) {
        case "GET":
          return "betöltése";
        case "POST":
          return "mentése";
        case "PATCH":
          return "frissítése";
        case "DELETE":
          return "törlése";
        default:
          return "művelete";
      }
    };
    const METHOD = method.toUpperCase();
    const fetchOptions = {
      method: METHOD,
    };
    if (METHOD !== "GET" && METHOD !== "DELETE") {
      const isFormData = input instanceof FormData;
      if (input) {
        fetchOptions.body = isFormData ? input : JSON.stringify(input);
      }
      // FormData esetén a böngésző maga állítja be a Content-Type-ot
      // (multipart/form-data; boundary=...) - ha kézzel adnánk meg, a
      // boundary hiányozna, és a szerver nem tudná feldolgozni a törzset.
      if (!isFormData) {
        fetchOptions.headers = {
          "Content-Type": "application/json",
        };
      }
    }
    const controller = new AbortController();
    timeoutId = setTimeout(() => controller.abort(), 10000);
    const PARAM = param ? `/${param}` : "";
    const result = await fetch(`${API_URL}${collection}${updateMode}${PARAM}`, {
      ...fetchOptions,
      credentials: "include",
      signal: controller.signal,
    });
    if (!result.ok) {
      const errorData = await result.json().catch(() => ({}));
      // A 401 (azonosítási hiba) NEM üres eredmény: korábban "warning"-ként
      // csendben emptyResult-ot adott vissza, így a felületen "nincs adat"-nak
      // látszott egy valójában megszakadt azonosítás. Most hibaként jelenik meg.
      if (result.status === 401)
        throw new Error(
          errorData.message ||
            "Az azonosítás sikertelen vagy lejárt. Jelentkezz be újra.",
        );
      throw new Error(
        errorData.message ||
          `HTTP ${result.status}: Hiba a ${subject} ${getOperation(METHOD)} során.`,
      );
    }
    if (result.status === 204) {
      return {
        status: "success",
        output: emptyResult,
        message: `A ${subject} ${getOperation(METHOD)} sikeres.`,
      };
    }
    const data = await result.json();
    if (
      (!data.data?.document || data.data.document.length === 0) &&
      METHOD === "GET"
    ) {
      return {
        status: "warning",
        output: emptyResult,
        message: `Nem található ${subject}!`,
      };
    }
    if (!data.data?.document && METHOD !== "GET") {
      throw new Error(`Érvénytelen ${subject} formátum!`);
    }
    const output = data.data.document;
    return {
      status: "success",
      output: output,
      message: `A ${subject} ${getOperation(METHOD)} sikeres.`,
    };
  } catch (error) {
    let errorMessage = error.message;
    if (error.name === "AbortError") {
      errorMessage = `A ${subject} betöltése túl hosszú időt vett igénybe.`;
    } else if (error instanceof TypeError) {
      errorMessage = `A szerverhez kapcsolódás sikertelen.`;
    }
    return { status: "error", output: emptyResult, message: errorMessage };
  } finally {
    clearTimeout(timeoutId);
  }
};

/*-------------------------------*/
/*MODUL EXPORT                   */
/*-------------------------------*/
export default fetchfactory;
export { API_ORIGIN };
