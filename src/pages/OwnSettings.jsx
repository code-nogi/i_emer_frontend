/* ----------------------------- */
/* IMPORTS                       */
/* ----------------------------- */
import { useEffect } from "react";
import { useForm, FormProvider } from "react-hook-form";
import {
  useGetCurrentUser,
  useUpdateUser,
} from "../features/authentication/useUser";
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
import Details from "../ui/Details";
import TextInput from "../ui/FormComponents/TextInput";
import SelectInput from "../ui/FormComponents/SelectInput";
import SaveIcon from "../icons/SaveIcon";
import { USER_ICONS, getUserIcon } from "../utilities/helperfunctions.jsx";
import { useState } from "react";

/* ----------------------------- */
/* COMPONENT                     */
/* ----------------------------- */
const OwnSettings = () => {
  const {
    isLoadingCurrentUser,
    user: currentUser,
    error: getCurrentUserError,
  } = useGetCurrentUser();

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

  const { update, isUpdating } = useUpdateUser();
  const ability = useAbility();

  const [iconKeyOverride, setIconKeyOverride] = useState(null);
  const [iconColorOverride, setIconColorOverride] = useState(null);

  const methods = useForm();
  const { handleSubmit, reset } = methods;

  const iconKey = iconKeyOverride ?? currentUser?.iconKey ?? "skull";
  const iconColor = iconColorOverride ?? currentUser?.iconColor ?? "#000000";

  useEffect(() => {
    if (isLoadingCurrentUser || getCurrentUserError) return;
    reset({
      lastName: currentUser.lastname,
      firstName: currentUser.firstname,
      middleName: currentUser.middlename ? currentUser.middlename : "",
    });
  }, [isLoadingCurrentUser, getCurrentUserError, reset, currentUser]);

  let isLoading =
    isLoadingCurrentUser || isLoadingUserRanks || isLoadingUserRoles;

  const loadError =
    getCurrentUserError || getUserRanksError || getUserRolesError;

  if (isLoading) return <LocalLoader />;
  if (loadError)
    return <QueryError error={loadError} subject="A lekérdezések" />;

  const isAuthorisedToEdit = ability.can("update", "User", "role");

  const handleIconChange = (key) => {
    setIconKeyOverride(key);
  };

  const handleIconColorChange = (color) => {
    setIconColorOverride(color);
  };

  const onSubmit = (formData) => {
    update({
      formData: {
        lastname: formData.lastName,
        firstname: formData.firstName,
        ...(formData.middleName && { middlename: formData.middleName }),
        rank: formData.rank,
        role: formData.role,
        iconKey,
        iconColor,
      },
      userId: currentUser.id,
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
          FELHASZNÁLÓ BEÁLLÍTÁSAI
        </StyledHeading>
        {getUserIcon(iconKey, iconColor)}
        <Details summaryText="IKON BEÁLLÍTÁSA">
          <StyledGridContainer
            $templatecolumns="1fr 1fr 1fr 1fr"
            $justify="start"
            $gap="2cqw"
          >
            {Object.entries(USER_ICONS).map(([key, Icon]) => (
              <button
                key={key}
                type="button"
                onClick={() => handleIconChange(key)}
              >
                <Icon color={iconColor} />
              </button>
            ))}
          </StyledGridContainer>
        </Details>
        <Details summaryText="SZÍN BEÁLLÍTÁSA">
          <input
            type="color"
            value={iconColor}
            onChange={(event) => handleIconColorChange(event.target.value)}
          />
        </Details>
        <FormProvider {...methods}>
          <StyledForm onSubmit={handleSubmit(onSubmit)} className="span-3">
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
            {isAuthorisedToEdit && (
              <>
                <SelectInput
                  legendText="Rendfokozat"
                  defaultValue={currentUser.rank}
                  hookFormKey="rank"
                  optionArray={Object.keys(userRanks).map((rank) => {
                    return { id: rank };
                  })}
                  optionTextBuilder={(rank) => userRanks[rank.id]}
                />
                <SelectInput
                  legendText="Beosztás"
                  defaultValue={currentUser.role}
                  hookFormKey="role"
                  optionArray={Object.keys(userRoles).map((role) => {
                    return { id: role };
                  })}
                  optionTextBuilder={(role) => userRoles[role.id]}
                />
              </>
            )}
            <StyledButton
              type="submit"
              $justifyself="end"
              disabled={isUpdating}
              title="Beállítások mentése"
            >
              <SaveIcon />
              <p>{isUpdating ? "MENTÉS..." : "MENTÉS"}</p>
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
export default OwnSettings;
