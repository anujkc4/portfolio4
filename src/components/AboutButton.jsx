import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

function AboutButton() {
  const isDark = useSelector((state) => state.theme.mode) === "dark";

  const buttonTheme = isDark
    ? "from-white/15 via-[#8fdcff]/10 to-white/5 text-white hover:text-[#d6f4ff] shadow-[inset_0_1px_1px_rgba(255,255,255,0.45),0_8px_24px_rgba(0,0,0,0.25)] hover:shadow-[inset_0_1px_1px_rgba(255,255,255,0.7),0_10px_30px_rgba(0,210,255,0.3)]"
    : "from-white/80 via-[#8fdcff]/25 to-white/50 text-slate-800 hover:text-[#0369a1] shadow-[inset_0_1px_1px_rgba(255,255,255,0.9),0_8px_20px_rgba(15,60,100,0.12)] hover:shadow-[inset_0_1px_1px_rgba(255,255,255,1),0_12px_30px_rgba(2,132,199,0.55)]";

  const edgeColor = isDark
    ? "linear-gradient(120deg,#ffffff,#8fdcff 25%,#c9d6ff 45%,rgba(255,255,255,0.15) 60%,#00d2ff 80%,#e4fbff)"
    : "linear-gradient(120deg,#7dd3fc,#0ea5e9 25%,#a5b4fc 45%,#e0f2fe 60%,#06b6d4 80%,#7dd3fc)";

  return (
    <Link
      to="/about"
      className={`group relative isolate inline-flex items-center rounded-2xl "bg-gradient-to-br" px-9 py-3 font-semibold backdrop-blur-md transition duration-300 hover:-translate-x-1 hover:scale-105 active:scale-95 ${buttonTheme}`}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl p-px opacity-70 transition duration-500 group-hover:opacity-100"
        style={{
          background: edgeColor,
          WebkitMask:
            "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
        }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-2xl"
      >
        <span
          className={`absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 "bg-gradient-to-r" from-transparent to-transparent transition-all duration-700 group-hover:left-[120%] ${isDark ? "via-white/40" : "via-white/90"}`}
        />
      </span>
      About me
    </Link>
  );
}

export default AboutButton;
