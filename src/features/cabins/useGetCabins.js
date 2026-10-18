import { useQuery } from "@tanstack/react-query";
import { getCabins } from "../../services/apiCabins";

export function useGetCabins() {
  const {
    isLoading,
    data: cabins,
    error,
  } = useQuery({
    //will identify the data we will get here
    queryKey: ["cabins"],
    //the function that will fetch the data from api- we used the one in apiCabins.js
    queryFn: getCabins,
  });
  return { isLoading, cabins, error };
}
