import React from "react";
import { File } from "lucide-react";
import { useSelector } from "react-redux";

function CodeDescription() {
  const details = [
    {
      key: "name: ",
      value: "anuj kc,",
    },
    {
      key: "skills: ",
      value: "MERN-STACK,",
    },
    {
      key: "location: ",
      value: "Nepal,",
    },
    {
      key: "work-experience: ",
      value: "student,",
    },
    {
      key: "openTo: ",
      value: "Internship, Junior role, Remote work",
    },
    {
      key: "motivation:",
      value: "learning and building,",
    },
    {
      key: "quote: ",
      value: "driven by curiosity,",
    },
  ];

  const mode = useSelector((state) => state.theme.mode);
  return (
    <>
      <div
        className={`w-2xl ml-6 rounded-xl border border-cyan-400 ${
          mode == "dark"
            ? "bg-slate-900 text-white  shadow-[inset_0_1px_1px_rgba(255,255,255,0.7),0_10px_30px_rgba(0,210,255,0.3)]"
            : "bg-white text-black shadow-[inset_0_1px_1px_rgba(255,255,255,1),0_12px_30px_rgba(2,132,199,0.55)]"
        }`}
      >
        <div
          className={`flex items-center h-8 rounded-t-xl gap-1 p-3 ${
            mode == "dark" ? "bg-slate-800 " : "bg-[#ece3e3]"
          }`}
        >
          <span className="w-2 h-2 rounded-full bg-yellow-500"></span>
          <span className="w-2 h-2 rounded-full bg-red-500"></span>
          <span className="w-2 h-2 rounded-full bg-green-500"></span>
          <span
            className={`h-8 flex items-center gap-2 p-2  ${
              mode == "dark" ? "bg-slate-900" : "bg-white"
            }`}
          >
            <File size={15} /> about.jsx
          </span>
        </div>
        <div className="flex p-2">
          <div className="p-4 font-mono">
            <p>const developer-profile ={" {"}</p>
            {details.map((item, index) => (
              <p key={index} className="flex">
                <span className="w-8 text-gray-500">{index + 1}</span>
                <span className="text-red-400">{item.key}</span>
                <span className="text-blue-400"> {`"${item.value}"`}</span>
              </p>
            ))}
            <p>
              <span className="text-gray-500">8</span>{" "}
              <span className="ml-3">{"};"}</span>
            </p>
          </div>
          <div className="p-4 ml-9 ">
            <img
              src="/images/photo1.png"
              alt="photo"
              className="w-40 aspect-3/4 object-cover  rounded-xl border-2 border-cyan-400 shadow-[inset_0_1px_1px_rgba(255,255,255,0.7),0_10px_30px_rgba(0,210,255,0.3)]"
            />
          </div>
        </div>
      </div>
    </>
  );
}
export default CodeDescription;
