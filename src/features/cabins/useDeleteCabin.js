import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteCabin as deleteCabinApi } from "../../services/apiCabins";
import toast from "react-hot-toast";

export function useDeleteCabin() {
  const queryClient = useQueryClient();

  const { isLoading: isDeleting, mutate: deleteCabin } = useMutation({
    //mutaion func from apiCabins.js that delete a row by id
    mutationFn: deleteCabinApi,
    //when the delete succes will invalidate the data so refetched the data then rerender rerender
    onSuccess: () => {
      toast.success("Cabin sucessfully deleted");
      queryClient.invalidateQueries({
        queryKey: ["cabins"], //cabins data that only be invalidate
      });
    },
    onError: (err) => toast.error(err.message),
  });

  return { isDeleting, deleteCabin };
}
