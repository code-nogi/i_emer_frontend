/* ----------------------------- */
/* IMPORTS                       */
/* ----------------------------- */
import { useState } from "react";
import { useFormContext } from "react-hook-form";
import {
  StyledFieldset,
  StyledTimeInput,
  StyledSelect,
} from "../StyledComponents";
import { toDatetimeLocal } from "../../utilities/helperfunctions.jsx";

/* ----------------------------- */
/* CONSTANT                      */
/* ----------------------------- */
const preDefinedOptions = [
  { id: "pre-defined-null", text: "Nincs kiválasztva" },
  { id: "today", text: "Mai" },
  { id: "this-week", text: "Eheti" },
  { id: "this-month", text: "Ehavi" },
  { id: "this-year", text: "Idei" },
];

/* ----------------------------- */
/* HELPER FUNCTION                */
/* ----------------------------- */
const getIntervalByOption = (optionId) => {
  const now = new Date();
  switch (optionId) {
    case "today": {
      const start = new Date(
        now.getFullYear(),
        now.getMonth(),
        now.getDate(),
        0,
        0,
        0,
      );
      const end = new Date(
        now.getFullYear(),
        now.getMonth(),
        now.getDate(),
        23,
        59,
        59,
      );
      return [start, end];
    }
    case "this-week": {
      const diffToMonday = (now.getDay() + 6) % 7;
      const start = new Date(now);
      start.setDate(now.getDate() - diffToMonday);
      start.setHours(0, 0, 0, 0);
      const end = new Date(start);
      end.setDate(start.getDate() + 6);
      end.setHours(23, 59, 59, 999);
      return [start, end];
    }
    case "this-month": {
      const start = new Date(now.getFullYear(), now.getMonth(), 1, 0, 0, 0);
      const end = new Date(
        now.getFullYear(),
        now.getMonth() + 1,
        0,
        23,
        59,
        59,
      );
      return [start, end];
    }
    case "this-year": {
      const start = new Date(now.getFullYear(), 0, 1, 0, 0, 0);
      const end = new Date(now.getFullYear(), 11, 31, 23, 59, 59);
      return [start, end];
    }
    default:
      return [null, null];
  }
};

/* ----------------------------- */
/* COMPONENT                     */
/* ----------------------------- */
const IntervalInput = ({
  legendText,
  hookFormKeyStart,
  hookFormKeyEnd,
  columnspan = "span 3",
}) => {
  const { register, setValue } = useFormContext();
  const [preDefinedOption, setPreDefinedOption] = useState("pre-defined-null");

  const handlePreDefinedChange = (event) => {
    const optionId = event.target.value;
    setPreDefinedOption(optionId);
    const [start, end] = getIntervalByOption(optionId);
    setValue(hookFormKeyStart, start ? toDatetimeLocal(start) : "");
    setValue(hookFormKeyEnd, end ? toDatetimeLocal(end) : "");
  };

  return (
    <StyledFieldset $templatecolumns="repeat(3, 1fr)" $columnspan={columnspan}>
      <legend>{legendText}</legend>
      <StyledTimeInput {...register(hookFormKeyStart)} />
      <StyledTimeInput {...register(hookFormKeyEnd)} />
      <StyledSelect value={preDefinedOption} onChange={handlePreDefinedChange}>
        {preDefinedOptions.map((option) => (
          <option key={option.id} value={option.id}>
            {option.text.toUpperCase()}
          </option>
        ))}
      </StyledSelect>
    </StyledFieldset>
  );
};

/* ----------------------------- */
/* EXPORTS                       */
/* ----------------------------- */
export default IntervalInput;
