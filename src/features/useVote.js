/* ----------------------------- */
/* IMPORTS                       */
/* ----------------------------- */
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import {
  getVotes,
  getVoteById,
  createVote,
  updateVote,
  updateReadVote,
  updateVoting,
  closeVote as closeVoteApi,
  reopenVote as reopenVoteApi,
} from "../services/apiVote";

/* ----------------------------- */
/* MUTATION FUNCTIONS            */
/* ----------------------------- */
const useGetVotes = (isClosed) => {
  const {
    isPending: isLoadingVotes,
    data: votes,
    error,
  } = useQuery({
    queryKey: isClosed ? ["closedVotes", isClosed] : ["votes", isClosed],
    queryFn: () => getVotes(isClosed),
  });
  return { isLoadingVotes, votes, error };
};

const useGetVoteById = (voteId, enabled = true) => {
  const {
    isPending: isLoadingVote,
    data: vote,
    error,
  } = useQuery({
    queryKey: ["vote", voteId],
    queryFn: () => getVoteById(voteId),
    enabled,
  });
  return { isLoadingVote, vote, error };
};

const useCreateVote = () => {
  const queryClient = useQueryClient();
  const { mutate: create, isPending: isCreating } = useMutation({
    mutationFn: createVote,
    onSuccess: () => {
      toast.success("A szavazás mentése sikeres.");
      queryClient.invalidateQueries({ queryKey: ["votes"] });
      queryClient.invalidateQueries({ queryKey: ["vote"] });
    },
  });
  return { create, isCreating };
};

const useUpdateVote = () => {
  const queryClient = useQueryClient();
  const { mutate: update, isPending: isUpdating } = useMutation({
    mutationFn: ({ formData, voteId }) => updateVote(formData, voteId),
    onSuccess: () => {
      toast.success("A szavazás frissítése sikeres.");
      queryClient.invalidateQueries({ queryKey: ["votes"] });
      queryClient.invalidateQueries({ queryKey: ["vote"] });
    },
  });
  return { update, isUpdating };
};

const useUpdateReadVote = () => {
  const queryClient = useQueryClient();
  const { mutate: updateRead, isPending: isUpdatingRead } = useMutation({
    mutationFn: (voteId) => updateReadVote(voteId),
    onSuccess: () => {
      toast.success("A szavazás megismerése sikeres.");
      queryClient.invalidateQueries({ queryKey: ["votes"] });
      queryClient.invalidateQueries({ queryKey: ["vote"] });
    },
  });
  return { updateRead, isUpdatingRead };
};

const useUpdateVoting = () => {
  const queryClient = useQueryClient();
  const { mutate: updateVote, isPending: isUpdatingVote } = useMutation({
    mutationFn: ({ voteId, selectedOption }) =>
      updateVoting(voteId, selectedOption),
    onSuccess: () => {
      toast.success("A választás mentése sikeres.");
      queryClient.invalidateQueries({ queryKey: ["votes"] });
      queryClient.invalidateQueries({ queryKey: ["vote"] });
    },
  });
  return { updateVote, isUpdatingVote };
};

const useCloseVote = () => {
  const queryClient = useQueryClient();
  const { mutate: closeVote, isPending: isClosingVote } = useMutation({
    mutationFn: (voteId) => closeVoteApi(voteId),
    onSuccess: () => {
      toast.success("A szavazás lezárása sikeres.");
      queryClient.invalidateQueries({ queryKey: ["votes"] });
      queryClient.invalidateQueries({ queryKey: ["closedVotes"] });
      queryClient.invalidateQueries({ queryKey: ["vote"] });
    },
  });
  return { closeVote, isClosingVote };
};

const useReopenVote = () => {
  const queryClient = useQueryClient();
  const { mutate: reopenVote, isPending: isReopeningVote } = useMutation({
    mutationFn: (voteId) => reopenVoteApi(voteId),
    onSuccess: () => {
      toast.success("A szavazás újranyitása sikeres.");
      queryClient.invalidateQueries({ queryKey: ["votes"] });
      queryClient.invalidateQueries({ queryKey: ["closedVotes"] });
      queryClient.invalidateQueries({ queryKey: ["vote"] });
    },
  });
  return { reopenVote, isReopeningVote };
};

/* ----------------------------- */
/* EXPORTS                       */
/* ----------------------------- */
export {
  useGetVotes,
  useGetVoteById,
  useCreateVote,
  useUpdateVote,
  useUpdateReadVote,
  useUpdateVoting,
  useCloseVote,
  useReopenVote,
};
