import React from "react";
import { Outlet } from "react-router-dom";

const PropertyLayout = () => {
  return (
    <div>
      <h1>Properties</h1>
      <Outlet />
    </div>
  );
};

export default PropertyLayout;
