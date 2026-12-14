import React from "react";
import { useSelector, useDispatch } from "react-redux";

function Home() {
  const mode = useSelector((state) => state.theme.mode);
  return (
    <div
      className={`${
        mode === "dark" ? "bg-[#080D20] text-white" : "bg-white text-black"
      }`}
    >
      home
    </div>
  );
}

export default Home;
