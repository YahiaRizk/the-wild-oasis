import { useMutation, useQueryClient } from "@tanstack/react-query";
import { login as loginApi } from "../../services/apiAuth";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

export function useLogin() {
  // const quryClient = useQueryClient();
  const navigte = useNavigate();
  const { mutate: login, isLoading } = useMutation({
    mutationFn: ({ email, password }) => loginApi({ email, password }),
    onSuccess: (user) => {
      // sets the user data in react query cash to the current user
      // so after login it will not refetch the use and render the app directlly
      // quryClient.setQueryData(["user"], user); not working

      navigte("/dashboard");
    },
    onError: (error) => {
      console.log("Error", error);
      toast.error("Provided email or password are incorrect");
    },
  });
  return { login, isLoading };
}
