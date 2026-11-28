import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteBooking as deleteBookingnApi } from "../../services/apiBookings";
import toast from "react-hot-toast";

export function useDeleteBooking() {
  const queryClient = useQueryClient();

  const { isLoading: isDeletingBooking, mutate: deleteBooking } = useMutation({
    //mutaion func from apiBooking.js that delete a row by id
    mutationFn: deleteBookingnApi,
    //when the delete succes will invalidate the data so refetched the data then rerender
    onSuccess: () => {
      toast.success("Booking sucessfully deleted");
      queryClient.invalidateQueries({
        queryKey: ["bookings"], //cabins data that only be invalidate
      });
    },
    onError: (err) => toast.error(err.message),
  });

  return { isDeletingBooking, deleteBooking };
}
