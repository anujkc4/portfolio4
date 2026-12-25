import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

function ProjectsButton() {
  const isDark = useSelector((state) => state.theme.mode) === "dark";

  const theme = isDark
    ? // Dark mode: white button, black text and arrow
      "bg-white text-black shadow-[inset_0_1px_1px_rgba(255,255,255,0.45),0_8px_24px_rgba(0,0,0,0.25)] hover:shadow-[inset_0_1px_1px_rgba(255,255,255,0.7),0_10px_30px_rgba(0,210,255,0.3)] "
    : // Light mode: black button, white text and arrow
      "bg-black text-white  shadow-[inset_0_1px_1px_rgba(255,255,255,0.9),0_8px_20px_rgba(15,60,100,0.12)] hover:shadow-[inset_0_1px_1px_rgba(255,255,255,1),0_12px_30px_rgba(2,132,199,0.55)]";

  return (
    <Link
      to="/projects"
      className={`group inline-flex items-center justify-center gap-2 rounded-2xl px-6 py-3 font-semibold transition duration-300 hover:-translate-x-1 hover:scale-105 active:scale-95 ${theme}`}
    >
      My Projects
      <ArrowRight className="size-5 transition-transform duration-300 group-hover:translate-x-1" />
    </Link>
  );
}

export default ProjectsButton;
