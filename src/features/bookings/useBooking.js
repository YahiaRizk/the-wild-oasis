import { useQuery } from "@tanstack/react-query";
import { getBooking } from "../../services/apiBookings";
import { useParams } from "react-router-dom";

export function useBooking() {
  const { bookingId } = useParams();
  const {
    isLoading,
    data: booking,
    error,
  } = useQuery({
    //will identify the data we will get here
    queryKey: ["booking", bookingId],
    //the function that will fetch the data from api- we used the one in apiCabins.js
    queryFn: () => getBooking(bookingId),
    // by default react query will try to get the data 3 times and next option will cancel that
    retry: false,
  });
  return { isLoading, booking, error };
}
