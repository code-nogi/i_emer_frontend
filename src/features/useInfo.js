/* ----------------------------- */
/* IMPORTS                       */
/* ----------------------------- */
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import {
  getInfos,
  getInfoById,
  createInfo,
  updateInfo,
  updateReadInfo,
  closeInfo as closeInfoApi,
  reopenInfo as reopenInfoApi,
} from "../services/apiInfo";

/* ----------------------------- */
/* MUTATION FUNCTIONS            */
/* ----------------------------- */
const useGetInfos = (isClosed = false) => {
  const {
    isPending: isLoadingInfos,
    data: infos,
    error,
  } = useQuery({
    queryKey: isClosed ? ["closedInfos", isClosed] : ["infos", isClosed],
    queryFn: () => getInfos(isClosed),
  });
  return { isLoadingInfos, infos, error };
};

const useGetInfoById = (infoId, enabled = true) => {
  const {
    isPending: isLoadingInfo,
    data: info,
    error,
  } = useQuery({
    queryKey: ["info", infoId],
    queryFn: () => getInfoById(infoId),
    enabled,
  });
  return { isLoadingInfo, info, error };
};

const useCreateInfo = () => {
  const queryClient = useQueryClient();
  const { mutate: create, isPending: isCreating } = useMutation({
    mutationFn: createInfo,
    onSuccess: () => {
      toast.success("Az információ mentése sikeres.");
      queryClient.invalidateQueries({ queryKey: ["infos"] });
      queryClient.invalidateQueries({ queryKey: ["info"] });
    },
  });
  return { create, isCreating };
};

const useUpdateInfo = () => {
  const queryClient = useQueryClient();
  const { mutate: update, isPending: isUpdating } = useMutation({
    mutationFn: ({ formData, infoId }) => updateInfo(formData, infoId),
    onSuccess: () => {
      toast.success("Az információ frissítése sikeres.");
      queryClient.invalidateQueries({ queryKey: ["infos"] });
      queryClient.invalidateQueries({ queryKey: ["info"] });
    },
  });
  return { update, isUpdating };
};

const useUpdateReadInfo = () => {
  const queryClient = useQueryClient();
  const { mutate: updateRead, isPending: isUpdatingRead } = useMutation({
    mutationFn: (infoId) => updateReadInfo(infoId),
    onSuccess: () => {
      toast.success("Az információ megismerése sikeres.");
      queryClient.invalidateQueries({ queryKey: ["infos"] });
      queryClient.invalidateQueries({ queryKey: ["info"] });
    },
  });
  return { updateRead, isUpdatingRead };
};

const useCloseInfo = () => {
  const queryClient = useQueryClient();
  const { mutate: closeInfo, isPending: isClosingInfo } = useMutation({
    mutationFn: (infoId) => closeInfoApi(infoId),
    onSuccess: () => {
      toast.success("Az információ lezárása sikeres.");
      queryClient.invalidateQueries({ queryKey: ["infos"] });
      queryClient.invalidateQueries({ queryKey: ["closedInfos"] });
      queryClient.invalidateQueries({ queryKey: ["info"] });
    },
  });
  return { closeInfo, isClosingInfo };
};

const useReopenInfo = () => {
  const queryClient = useQueryClient();
  const { mutate: reopenInfo, isPending: isReopeningInfo } = useMutation({
    mutationFn: (infoId) => reopenInfoApi(infoId),
    onSuccess: () => {
      toast.success("Az információ újranyitása sikeres.");
      queryClient.invalidateQueries({ queryKey: ["infos"] });
      queryClient.invalidateQueries({ queryKey: ["closedInfos"] });
      queryClient.invalidateQueries({ queryKey: ["info"] });
    },
  });
  return { reopenInfo, isReopeningInfo };
};

/* ----------------------------- */
/* EXPORTS                       */
/* ----------------------------- */
export {
  useGetInfos,
  useGetInfoById,
  useCreateInfo,
  useUpdateInfo,
  useUpdateReadInfo,
  useCloseInfo,
  useReopenInfo,
};
