import React from "react";
import { useSelector } from "react-redux";
import { Sparkles } from "lucide-react";

function Hobbies() {
  const mode = useSelector((state) => state.theme.mode);
  return (
    <>
      <div
        className={`border-2 rounded-xl border-cyan-400 ml-6 w-sm h-1/2 ${
          mode == "dark"
            ? "bg-slate-900 text-white  shadow-[inset_0_1px_1px_rgba(255,255,255,0.7),0_10px_30px_rgba(0,210,255,0.3)]"
            : "bg-white text-black shadow-[inset_0_1px_1px_rgba(255,255,255,1),0_12px_30px_rgba(2,132,199,0.55)]"
        }`}
      >
        hi
      </div>
    </>
  );
}

export default Hobbies;
<Sparkles strokeWidth={1.5} />;
