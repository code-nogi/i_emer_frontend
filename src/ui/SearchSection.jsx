/* ----------------------------- */
/* IMPORTS                       */
/* ----------------------------- */
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router";
import { useForm, FormProvider } from "react-hook-form";
import { useGetUsers } from "../features/authentication/useUser";
import { useGetConstant } from "../features/useConstant";
import {
  StyledSearshSection,
  StyledForm,
  StyledButton,
} from "./StyledComponents";
import FilterDetails from "./FilterDetails";
import SearchInput from "./FormComponents/SearchInput";
import SelectInput from "./FormComponents/SelectInput";
import IntervalInput from "./FormComponents/IntervalInput";
import GroupCheckboxInput from "./FormComponents/GroupCheckboxInput";
import LocalLoader from "./LocalLoader";
import QueryError from "./QueryError";
import FilterIcon from "../icons/FilterIcon";
import DeleteIcon from "../icons/DeleteIcon";
import { getFullName, toArray } from "../utilities/helperfunctions.jsx";

/* ----------------------------- */
/* COMPONENT                     */
/* ----------------------------- */
const SearchSection = () => {
  const {
    isPending: isLoadingUsers,
    error: getUsersError,
    users,
  } = useGetUsers();

  const {
    isLoadingConstant: isLoadingTopics,
    error: getTopicsError,
    constant: topics,
  } = useGetConstant("topics");

  const isLoading = isLoadingUsers || isLoadingTopics;
  const loadError = getUsersError || getTopicsError;

  const [searchParams, setSearchParams] = useSearchParams();

  const methods = useForm();
  const { handleSubmit, watch, reset } = methods;

  const [resetCount, setResetCount] = useState(0);

  const clearFiltersButton = (
    <StyledButton
      type="button"
      $size="1.5"
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
        reset();
        setResetCount((count) => count + 1);
        [...searchParams.keys()].forEach((key) => {
          if (key !== "sort") searchParams.delete(key);
        });
        setSearchParams(searchParams);
      }}
      title="Szűrők törlése"
    >
      <DeleteIcon />
      SZŰRŐK TÖRLÉSE
    </StyledButton>
  );

  //searchParams beállítása a form értékek módosítása esetén
  useEffect(() => {
    const subscription = watch((formData) => {
      Object.keys(formData).forEach((key) => {
        const value = toArray(formData[key]).join(",");
        if (value) {
          searchParams.set(key, value);
        } else {
          searchParams.delete(key);
        }
      });
      setSearchParams(searchParams);
    });
    return () => subscription.unsubscribe();
  }, [watch, searchParams, setSearchParams]);

  //searchParams alapján a form kezdeti értékeinek beállítása
  useEffect(() => {
    const initialValues = Object.fromEntries(
      [...searchParams.keys()]
        .filter((key) => key !== "sort")
        .map((key) => {
          const value = searchParams.get(key);
          return [key, key === "topics" ? value.split(",") : value];
        }),
    );
    reset(initialValues);
  }, []);

  if (isLoading) return <LocalLoader />;
  if (loadError) return <QueryError error={loadError} />;

  const onSubmit = () => {};

  return (
    <StyledSearshSection>
      <FilterDetails
        summaryIcon={<FilterIcon />}
        summarySubject="szűrők"
        summaryExtra={clearFiltersButton}
        initialOpen={
          [...searchParams.keys()].filter((key) => key !== "sort").length > 0
        }
      >
        <FormProvider {...methods}>
          <StyledForm
            onSubmit={handleSubmit(onSubmit)}
            $templatecolumns="repeat(3, 1fr)"
            $gap="1cqw"
            $fontsize="1cqw"
            $lineheight="1cqw"
          >
            <SearchInput
              legendText="Címben/Leírásban keresés"
              placeholderText="Keresett kifejezés"
              hookFormKey="keywordsearch"
            />
            <SelectInput
              legendText="Szerző keresése"
              hookFormKey="authorsearch"
              optionArray={[
                {
                  id: "authorsearch-null",
                  value: "",
                  text: "Nincs kiválasztva",
                },
                ...users,
              ]}
              optionTextBuilder={(user) =>
                user.text
                  ? user.text.toUpperCase()
                  : `${getFullName(user)} - ${user.position}`
              }
            />
            <SelectInput
              legendText="Felelős keresése"
              hookFormKey="responsiblesearch"
              optionArray={[
                {
                  id: "responsiblesearch-null",
                  value: "",
                  text: "Nincs kiválasztva",
                },
                ...users,
              ]}
              optionTextBuilder={(user) =>
                user.text
                  ? user.text.toUpperCase()
                  : `${getFullName(user)} - ${user.position}`
              }
            />
            <IntervalInput
              key={`createdAt-${resetCount}`}
              legendText="Létrehozás időpontjára keresés"
              hookFormKeyStart="createdAtStart"
              hookFormKeyEnd="createdAtEnd"
            />
            <IntervalInput
              key={`updatedAt-${resetCount}`}
              legendText="Frissítés időpontjára keresés"
              hookFormKeyStart="updatedAtStart"
              hookFormKeyEnd="updatedAtEnd"
            />
            <GroupCheckboxInput
              legendText="Témákra keresés"
              hookFormKey="topics"
              groupKeys={Object.keys(topics)}
              groups={topics}
              columnspan="span 3"
            />
          </StyledForm>
        </FormProvider>
      </FilterDetails>
    </StyledSearshSection>
  );
};

/* ----------------------------- */
/* EXPORTS                       */
/* ----------------------------- */
export default SearchSection;
