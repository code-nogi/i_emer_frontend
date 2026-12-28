/* ----------------------------- */
/* IMPORTS                       */
/* ----------------------------- */
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import {
  getRecruits,
  getRecruitById,
  createRecruit,
  updateRecruit,
  updateReadRecruit,
  updateApplyRecruit,
  closeRecruit as closeRecruitApi,
  reopenRecruit as reopenRecruitApi,
} from "../services/apiRecruit";

/* ----------------------------- */
/* MUTATION FUNCTIONS            */
/* ----------------------------- */
const useGetRecruits = (isClosed = false) => {
  const {
    isPending: isLoadingRecruits,
    data: recruits,
    error,
  } = useQuery({
    queryKey: isClosed ? ["closedRecruits", isClosed] : ["recruits", isClosed],
    queryFn: () => getRecruits(isClosed),
  });
  return { isLoadingRecruits, recruits, error };
};

const useGetRecruitById = (recruitId, enabled = true) => {
  const {
    isPending: isLoadingRecruit,
    data: recruit,
    error,
  } = useQuery({
    queryKey: ["recruit", recruitId],
    queryFn: () => getRecruitById(recruitId),
    enabled,
  });
  return { isLoadingRecruit, recruit, error };
};

const useCreateRecruit = () => {
  const queryClient = useQueryClient();
  const { mutate: create, isPending: isCreating } = useMutation({
    mutationFn: createRecruit,
    onSuccess: () => {
      toast.success("A toborzás mentése sikeres.");
      queryClient.invalidateQueries({ queryKey: ["recruits"] });
      queryClient.invalidateQueries({ queryKey: ["recruit"] });
    },
  });
  return { create, isCreating };
};

const useUpdateRecruit = () => {
  const queryClient = useQueryClient();
  const { mutate: update, isPending: isUpdating } = useMutation({
    mutationFn: ({ formData, recruitId }) => updateRecruit(formData, recruitId),
    onSuccess: () => {
      toast.success("A toborzás frissítése sikeres.");
      queryClient.invalidateQueries({ queryKey: ["recruits"] });
      queryClient.invalidateQueries({ queryKey: ["recruit"] });
    },
  });
  return { update, isUpdating };
};

const useUpdateReadRecruit = () => {
  const queryClient = useQueryClient();
  const { mutate: updateRead, isPending: isUpdatingRead } = useMutation({
    mutationFn: (recruitId) => updateReadRecruit(recruitId),
    onSuccess: () => {
      toast.success("A toborzás megismerése sikeres.");
      queryClient.invalidateQueries({ queryKey: ["recruits"] });
      queryClient.invalidateQueries({ queryKey: ["recruit"] });
    },
  });
  return { updateRead, isUpdatingRead };
};

const useUpdateApplyRecruit = () => {
  const queryClient = useQueryClient();
  const { mutate: updateApply, isPending: isUpdatingApply } = useMutation({
    mutationFn: (recruitId) => updateApplyRecruit(recruitId),
    onSuccess: () => {
      toast.success("A toborzásra jelentkezés sikeres.");
      queryClient.invalidateQueries({ queryKey: ["recruits"] });
      queryClient.invalidateQueries({ queryKey: ["recruit"] });
    },
  });
  return { updateApply, isUpdatingApply };
};

const useCloseRecruit = () => {
  const queryClient = useQueryClient();
  const { mutate: closeRecruit, isPending: isClosingRecruit } = useMutation({
    mutationFn: (recruitId) => closeRecruitApi(recruitId),
    onSuccess: () => {
      toast.success("A toborzás lezárása sikeres.");
      queryClient.invalidateQueries({ queryKey: ["recruits"] });
      queryClient.invalidateQueries({ queryKey: ["closedRecruits"] });
      queryClient.invalidateQueries({ queryKey: ["recruit"] });
    },
  });
  return { closeRecruit, isClosingRecruit };
};

const useReopenRecruit = () => {
  const queryClient = useQueryClient();
  const { mutate: reopenRecruit, isPending: isReopeningRecruit } = useMutation({
    mutationFn: (recruitId) => reopenRecruitApi(recruitId),
    onSuccess: () => {
      toast.success("A toborzás újranyitása sikeres.");
      queryClient.invalidateQueries({ queryKey: ["recruits"] });
      queryClient.invalidateQueries({ queryKey: ["closedRecruits"] });
      queryClient.invalidateQueries({ queryKey: ["recruit"] });
    },
  });
  return { reopenRecruit, isReopeningRecruit };
};

/* ----------------------------- */
/* EXPORTS                       */
/* ----------------------------- */
export {
  useGetRecruits,
  useGetRecruitById,
  useCreateRecruit,
  useUpdateRecruit,
  useUpdateReadRecruit,
  useUpdateApplyRecruit,
  useCloseRecruit,
  useReopenRecruit,
};
