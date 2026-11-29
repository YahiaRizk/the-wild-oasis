import styled from "styled-components";
import { useUser } from "../features/authentication/useUser";
import Spinner from "./Spinner";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const FullPage = styled.div`
  height: 100%;
  background-color: var(--color-grey-50);
  display: flex;
  justify-content: center;
  align-items: center;
`;

function ProtectedRoute({ children }) {
  const navigate = useNavigate();

  // 1- Load the authinticated user
  const { isLoading, isAuthenticated } = useUser();

  // 2-if there is no user redirect to login page
  // we call the navigate function in an effect as it cannot be called in function top level
  useEffect(
    function () {
      if (!isAuthenticated && !isLoading) {
        navigate("/login");
      }
    },
    [navigate, isAuthenticated, isLoading],
  );

  // 3-while loading render spinner
  if (isLoading)
    return (
      <FullPage>
        <Spinner />
      </FullPage>
    );

  // 4-if there is a user render the app
  if (isAuthenticated) return children;
}

export default ProtectedRoute;
