import React from "react";
import { NavLink, useRouteError } from "react-router-dom";

const ErrorPage = () => {
  const error = useRouteError();
  return (
    <div>
      <h1>404 Page Not Found</h1>
      <NavLink to="/"><button>Go to Home</button></NavLink>
    </div>
  );
};
 
export default ErrorPage;
