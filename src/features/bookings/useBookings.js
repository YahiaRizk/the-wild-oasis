import { useQuery } from "@tanstack/react-query";
import { getBookings } from "../../services/apiBookings";
import { useSearchParams } from "react-router-dom";

export function useBookings() {
  const [searchParams] = useSearchParams();
  const filterValue = searchParams.get("status");
  // FILTER
  // if there is no filter or the filter is already all we return null so
  // the qury will return all cabins otherwise we return the filter object and pass it to the query function
  const filter =
    filterValue === null || filterValue === "all"
      ? null
      : { field: "status", value: filterValue, method: "eq" };
  // { field: "totalPrice", value: 5000, method: "gte" };

  // SORT
  const sortValue = searchParams.get("sortBy") || "startDate-desc";
  const [field, direction] = sortValue.split("-");
  const sortBy = { field, direction };

  const {
    isLoading,
    data: bookings,
    error,
  } = useQuery({
    // here we pass filter to array so whenever the filter changed
    // the data will be refetched
    queryKey: ["bookings", filter, sortBy],
    queryFn: () => getBookings(filter, sortBy),
  });
  return { bookings, isLoading, error };
}
