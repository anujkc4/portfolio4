import React from "react";
import { Outlet, NavLink } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { toggleTheme } from "../redux/themeSlice";
import {
  Home,
  User,
  FolderKanban,
  Download,
  Mail,
  Moon,
  Sun,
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
      name: "Resume",
      icon: Download,
      download: true,
    },
    {
      name: "ContactMe",
      path: "/contactme",
      icon: Mail,
    },
  ];

  const mode = useSelector((state) => state.theme.mode);
  const dispatch = useDispatch();
  return (
    <div className="flex min-h-screen">
      <aside
        className={`relative flex flex-col justify-center items-center w-15 p-6 vertical-line ${
          mode === "dark"
            ? "bg-[#020308] text-white"
            : "bg-[#e5d4d4] text-black"
        }`}
      >
        <nav className="flex flex-col gap-7 justify-center items-center">
          {navItems.map((navItem) => {
            const Icon = navItem.icon;

            if (navItem.name === "Resume") {
              return (
                <a
                  key={navItem.name}
                  href="./resume.pdf"
                  download
                  className="transition-colors duration-200 hover:text-[#00d0ff]"
                >
                  <Icon size={22} strokeWidth={2.2} />
                </a>
              );
            }
            return (
              <NavLink
                key={navItem.name}
                to={navItem.path}
                className={({ isActive }) =>
                  `transition-colors duration-200 ${
                    isActive
                      ? "text-[#2563EB]"
                      : mode === "dark"
                        ? "text-white hover:text-[#00d0ff]"
                        : "text-black hover:text-[#00d0ff]"
                  }`
                }
              >
                <Icon size={22} strokeWidth={2.2} />
              </NavLink>
            );
          })}
        </nav>
        <button
          className="absolute bottom-6 active:scale-90 transition-all duration-200 cursor-pointer hover:text-[#00d0ff]"
          onClick={() => dispatch(toggleTheme())}
        >
          {mode === "dark" ? (
            <Moon strokeWidth={1.5} />
          ) : (
            <Sun strokeWidth={1.5} />
          )}
        </button>
      </aside>

      <main
        className={`flex-1 transition-colors duration-300 ${
          mode === "dark" ? "bg-[#080D20] text-white" : "bg-white text-black"
        }`}
      >
        <div className="m-4">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

export default MainLayout;
