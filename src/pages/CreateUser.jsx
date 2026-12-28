/* ----------------------------- */
/* IMPORTS                       */
/* ----------------------------- */
import { Navigate } from "react-router";
import { useForm, FormProvider } from "react-hook-form";
import { useCreateUser } from "../features/authentication/useUser";
import { useGetConstant } from "../features/useConstant.js";
import { useAbility } from "../features/authentication/AbilityContext";
import {
  StyledVerticalContainer,
  StyledGridContainer,
  StyledHeading,
  StyledButton,
  StyledForm,
} from "../ui/StyledComponents";
import LocalLoader from "../ui/LocalLoader";
import QueryError from "../ui/QueryError";
import TextInput from "../ui/FormComponents/TextInput";
import SelectInput from "../ui/FormComponents/SelectInput";
import SaveIcon from "../icons/SaveIcon";

/* ----------------------------- */
/* COMPONENT                     */
/* ----------------------------- */
const CreateUser = () => {
  const {
    isLoadingConstant: isLoadingUserRanks,
    error: getUserRanksError,
    constant: userRanks,
  } = useGetConstant("userranks");

  const {
    isLoadingConstant: isLoadingUserRoles,
    error: getUserRolesError,
    constant: userRoles,
  } = useGetConstant("userroles");

  const { create, isCreating } = useCreateUser();
  const ability = useAbility();

  const methods = useForm();
  const { handleSubmit } = methods;

  let isLoading = isLoadingUserRanks || isLoadingUserRoles;

  const loadError = getUserRanksError || getUserRolesError;

  if (!ability.can("create", "User"))
    return <Navigate to="/settings/own" replace />;
  if (isLoading) return <LocalLoader />;
  if (loadError)
    return <QueryError error={loadError} subject="A lekérdezések" />;

  const onSubmit = (formData) => {
    create({
      formData: {
        username: formData.username,
        lastname: formData.lastName,
        firstname: formData.firstName,
        ...(formData.middleName && { middlename: formData.middleName }),
        rank: formData.rank,
        role: formData.role,
      },
    });
  };

  return (
    <StyledVerticalContainer
      $align="stretch"
      $boxshadow="0 0 0.8cqw var(--color-dark)"
      $borderradius="0.5cqw"
      $padding="1cqw"
    >
      <StyledGridContainer
        $templatecolumns="5cqw 1fr 1fr"
        $justify="start"
        $align="start"
        $gap="2cqw"
      >
        <StyledHeading
          className="span-3"
          $fontsize="2.5cqw"
          $lineheight="3cqw"
          $textalign="center"
          $padding="0.5cqw"
          $width="stretch"
        >
          FELHASZNÁLÓ LÉTREHOZÁSA
        </StyledHeading>
        <FormProvider {...methods}>
          <StyledForm onSubmit={handleSubmit(onSubmit)} className="span-3">
            <TextInput
              legendText="Felhasználónév"
              hookFormKey="username"
              validation={{ required: "A felhasználónév megadása kötelező." }}
            />
            <TextInput
              legendText="Vezetéknév"
              hookFormKey="lastName"
              validation={{ required: "A vezetéknév megadása kötelező." }}
            />
            <TextInput
              legendText="Keresztnév #1"
              hookFormKey="firstName"
              validation={{ required: "A keresztnév megadása kötelező." }}
            />
            <TextInput legendText="Keresztnév #2" hookFormKey="middleName" />
            <SelectInput
              legendText="Rendfokozat"
              hookFormKey="rank"
              optionArray={Object.keys(userRanks).map((rank) => {
                return { id: rank };
              })}
              optionTextBuilder={(rank) => userRanks[rank.id]}
            />
            <SelectInput
              legendText="Beosztás"
              hookFormKey="role"
              optionArray={Object.keys(userRoles).map((role) => {
                return { id: role };
              })}
              optionTextBuilder={(role) => userRoles[role.id]}
            />
            <StyledButton
              type="submit"
              $justifyself="end"
              disabled={isCreating}
              title="Beállítások mentése"
            >
              <SaveIcon />
              <p>{isCreating ? "MENTÉS..." : "MENTÉS"}</p>
            </StyledButton>
          </StyledForm>
        </FormProvider>
      </StyledGridContainer>
    </StyledVerticalContainer>
  );
};

/* ----------------------------- */
/* EXPORTS                       */
/* ----------------------------- */
export default CreateUser;
