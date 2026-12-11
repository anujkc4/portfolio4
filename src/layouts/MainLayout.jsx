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
      path: "/about",
    },
  ];
  return (
    <div className="flex min-h-screen">
      <aside className=" w-15 bg-black text-white p-6 vertical-line">
        <nav className="flex flex-wrap">
          {navItems.map((navItem) => (
            <NavLink
              key={navItem.name}
              to={navItem.path}
              className={({ isActive }) =>
                isActive
                  ? "text-blue-400 font-bold"
                  : "text-gray-300 hover:text-white"
              }
            >
              {navItem.name}
            </NavLink>
          ))}
        </nav>
      </aside>

      <main className="bg-[#080D20] flex-1">
        <Outlet />
      </main>
    </div>
  );
}

export default MainLayout;
