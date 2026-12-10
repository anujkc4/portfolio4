import React from "react";
import { Outlet, NavLink } from "react-router-dom";

function MainLayout() {
  const navItems = [
    {
      name: "Home",
      path: "/",
    },
    {
      name: "About",
      path: "About",
    },
  ];
  return (
    <>
      <aside>sidebar</aside>

      <main>{Outlet}</main>
    </>
  );
}

export default MainLayout;
