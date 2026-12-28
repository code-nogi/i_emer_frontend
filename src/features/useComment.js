/* ----------------------------- */
/* IMPORTS                       */
/* ----------------------------- */
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import {
  getCommentsByAnchor,
  getCommentNumberByAnchor,
  getLatestComments,
  createComment,
  updateComment,
  cancelComment,
} from "../services/apiComment";

/* ----------------------------- */
/* MUTATION FUNCTIONS            */
/* ----------------------------- */
const useGetCommentsByAnchor = (anchorId, enabled = true) => {
  const {
    isPending: isLoadingComments,
    data: comments,
    error,
  } = useQuery({
    queryKey: ["comments", anchorId],
    queryFn: () => getCommentsByAnchor(anchorId),
    enabled: enabled && Boolean(anchorId),
  });
  return { isLoadingComments, error, comments };
};

const useGetCommentNumberByAnchor = (anchorId) => {
  const {
    isPending: isLoadingCommentNumber,
    data: commentNumber,
    error,
  } = useQuery({
    queryKey: ["commentNumber", anchorId],
    queryFn: () => getCommentNumberByAnchor(anchorId),
  });
  return { isLoadingCommentNumber, error, commentNumber };
};

const useGetLatestComments = () => {
  const {
    isPending: isLoadingLatestComments,
    data: latestComments,
    error,
  } = useQuery({
    queryKey: ["latestComments"],
    queryFn: () => getLatestComments(),
  });
  return { isLoadingLatestComments, error, latestComments };
};

const useCreateComment = () => {
  const queryClient = useQueryClient();
  const { mutate: create, isPending: isCreating } = useMutation({
    mutationFn: createComment,
    onSuccess: () => {
      toast.success("A hozzászólás mentése sikeres.");
      queryClient.invalidateQueries({ queryKey: ["comments"] });
      queryClient.invalidateQueries({ queryKey: ["commentNumber"] });
    },
  });
  return { create, isCreating };
};

const useUpdateComment = () => {
  const queryClient = useQueryClient();
  const { mutate: update, isPending: isUpdating } = useMutation({
    mutationFn: ({ formData, commentId }) => updateComment(commentId, formData),
    onSuccess: () => {
      toast.success("A hozzászólás frissítése sikeres.");
      queryClient.invalidateQueries({ queryKey: ["comments"] });
    },
  });
  return { update, isUpdating };
};

const useCancelComment = () => {
  const queryClient = useQueryClient();
  const { mutate: cancel, isPending: isCancelling } = useMutation({
    mutationFn: (commentId) => cancelComment(commentId),
    onSuccess: () => {
      toast.success("A hozzászólás visszavonása sikeres.");
      queryClient.invalidateQueries({ queryKey: ["comments"] });
    },
  });
  return { cancel, isCancelling };
};

/* ----------------------------- */
/* EXPORTS                       */
/* ----------------------------- */
export {
  useGetCommentsByAnchor,
  useGetCommentNumberByAnchor,
  useGetLatestComments,
  useCreateComment,
  useUpdateComment,
  useCancelComment,
};
