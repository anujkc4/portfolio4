import React from "react";
import { Outlet, NavLink } from "react-router-dom";
import {
  Home,
  User,
  FolderKanban,
  Download,
  ContactRound,
  Moon,
} from "lucide-react";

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
      download: true,
    },
    {
      name: "ContactMe",
      path: "/contactme",
      icon: ContactRound,
    },
  ];
  return (
    <div className="flex min-h-screen">
      <aside className="flex justify-center items-center w-15 bg-black text-white p-6 vertical-line">
        <nav className="flex flex-col gap-4">
          {navItems.map((navItem) => {
            const Icon = navItem.icon;

            if (navItem.name === "resume") {
              return (
                <a key={navItem.name} href="./resume.pdf" download>
                  <Icon size={22} className="color-white" />
                </a>
              );
            }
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
                <Icon size={22} className="color-white" />
              </NavLink>
            );
          })}
        </nav>
        <Moon strokeWidth={1.5} />
      </aside>

      <main className="bg-[#080D20] flex-1">
        <Outlet />
      </main>
    </div>
  );
}

export default MainLayout;
