import React from "react";
import { useSelector } from "react-redux";
import {
  Sparkles,
  Gamepad2,
  Trophy,
  Plane,
  Cpu,
  Headphones,
  ChessKing,
} from "lucide-react";
import { span } from "motion/react-client";

function Hobbies() {
  const mode = useSelector((state) => state.theme.mode);

  const hobbies = [
    {
      icon: Gamepad2,
      value: "Online Games",
    },
    {
      icon: Trophy,
      value: "Playing Sports",
    },
    {
      icon: Plane,
      value: "Travelling",
    },
    {
      icon: Cpu,
      value: "Exploring Tech",
    },
    {
      icon: Headphones,
      value: "Listening Music",
    },
    {
      icon: ChessKing,
      value: "Chess",
    },
  ];

  const interests = ["Full Stack", "AI & ML", "Open Source", "UI/UX Design"];
  return (
    <>
      <div
        className={`border rounded-xl border-cyan-400 ml-6 w-sm p-4 ${
          mode == "dark"
            ? "bg-slate-900 text-white  shadow-[inset_0_1px_1px_rgba(255,255,255,0.7),0_10px_30px_rgba(0,210,255,0.3)]"
            : "bg-white text-black shadow-[inset_0_1px_1px_rgba(255,255,255,1),0_12px_30px_rgba(2,132,199,0.55)]"
        }`}
      >
        <div className="flex items-center gap-2 mb-3">
          <Sparkles size={22} className="text-cyan-400" />
          <h2 className="text-xl font-bold">Hobbies & Interests</h2>
        </div>
        <div className="h-1 w-90 mb-3 rounded-full bg-linear-to-r from-cyan-400 via-cyan-500 to-transparent" />
        <div className="grid grid-cols-2 gap-4 p-3">
          {hobbies.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.value} className="flex items-center gap-2 ">
                <div className="bg-cyan-500/10 p-1.5 border border-cyan-400/30 rounded-xl dark:bg-cyan-400/10 dark:border-cyan-400/40">
                  <Icon
                    strokeWidth={1.5}
                    className={
                      mode == "dark" ? "text-cyan-400" : "text-cyan-600"
                    }
                  />
                </div>
                <span>{item.value}</span>
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap gap-2">
          {interests.map((value) => (
            <span
              key={value}
              className={`px-4 py-1 rounded-xl border text-sm font-medium transition-all duration-300 hover:scale-105 ${
                mode === "dark"
                  ? "bg-slate-800 border-cyan-500/40 text-cyan-300 hover:bg-slate-700 hover:border-cyan-400"
                  : "bg-sky-50 border-sky-300 text-sky-700 hover:bg-sky-100 hover:border-sky-500"
              }`}
            >
              {value}
            </span>
          ))}
        </div>
      </div>
    </>
  );
}

export default Hobbies;
