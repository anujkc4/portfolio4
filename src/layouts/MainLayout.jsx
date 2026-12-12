import React from "react";
import { Outlet, NavLink } from "react-router-dom";
import { Home, User, FolderKanban, Download } from "lucide-react";

function MainLayout() {
  const navItems = [
    {
      name: "Home",
      path: "/",
      icon: Home,
    },
    {
      name: "About",
      path: "/about",
      icon: User,
    },
    {
      name: "Project",
      path: "/project",
      icon: FolderKanban,
    },
    {
      name: "resume",
      icon: Download,
    },
  ];
  return (
    <div className="flex min-h-screen">
      <aside className=" w-15 bg-black text-white p-6 vertical-line">
        <nav className="flex flex-wrap">
          {navItems.map((navItem) => {
            const Icon = navItem.icon;

            return (
              <NavLink
                key={navItem.name}
                to={navItem.path}
                className={({ isActive }) =>
                  isActive
                    ? "text-blue-400 font-bold"
                    : "text-gray-300 hover:text-white"
                }
              >
                <Icon size={21} className="color-white" />
              </NavLink>
            );
          })}
        </nav>
      </aside>

      <main className="bg-[#080D20] flex-1">
        <Outlet />
      </main>
    </div>
  );
}

export default MainLayout;
