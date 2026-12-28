/* ----------------------------- */
/* IMPORTS                       */
/* ----------------------------- */
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import {
  getUsers,
  getCurrentUser,
  createUser,
  updateUser,
} from "../../services/apiUser";

/* ----------------------------- */
/* QUERY FUNCTIONS               */
/* ----------------------------- */
const useGetUsers = () => {
  const {
    isPending,
    data: users,
    error,
  } = useQuery({
    queryKey: ["users"],
    queryFn: getUsers,
  });
  return { isPending, error, users };
};

const useGetCurrentUser = () => {
  const {
    isPending: isLoadingCurrentUser,
    data: user,
    error,
  } = useQuery({
    queryKey: ["currentUser"],
    queryFn: getCurrentUser,
  });
  return { isLoadingCurrentUser, error, user };
};

const useCreateUser = () => {
  const queryClient = useQueryClient();
  const { mutate: create, isPending: isCreating } = useMutation({
    mutationFn: createUser,
    onSuccess: () => {
      toast.success("A felhasználó létrehozása sikeres.");
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
  });
  return { create, isCreating };
};

const useUpdateUser = () => {
  const queryClient = useQueryClient();
  const { mutate: update, isPending: isUpdating } = useMutation({
    mutationFn: ({ formData, userId }) => updateUser(formData, userId),
    onSuccess: () => {
      toast.success("A felhasználó adatainak frissítése sikeres.");
      queryClient.invalidateQueries({ queryKey: ["currentUser"] });
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
  });
  return { update, isUpdating };
};

/* ----------------------------- */
/* EXPORTS                       */
/* ----------------------------- */
export { useGetUsers, useGetCurrentUser, useCreateUser, useUpdateUser };
