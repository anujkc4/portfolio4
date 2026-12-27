import React from "react";
import { File } from "lucide-react";

function CodeDescription() {
  const details = [
    {
      key: "name: ",
      value: "anuj kc,",
    },
    {
      key: "role: ",
      value: "software engineer,",
    },
    {
      key: "work-experience: ",
      value: "working remotely,",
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
  return (
    <>
      <div className="w-2xl bg-slate-900 text-white rounded-xl border border-cyan-400">
        <div className="flex items-center h-8 rounded-t-xl gap-1 p-3  bg-slate-800">
          <span className="w-2 h-2 rounded-full bg-yellow-500"></span>
          <span className="w-2 h-2 rounded-full bg-red-500"></span>
          <span className="w-2 h-2 rounded-full bg-green-500"></span>
          <span className="h-8 flex items-center gap-2 p-2 bg-slate-900">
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
                <span className="text-blue-400">{`"${item.value}"`}</span>
              </p>
            ))}
            6<span className="ml-3">{"};"}</span>
          </div>
          <div className="p-4 ml-9">
            <img
              src="/images/photo1.png"
              alt="photo"
              className="w-40 aspect-3/4 object-cover"
            />
          </div>
        </div>
      </div>
    </>
  );
}
export default CodeDescription;
