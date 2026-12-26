import React from "react";

function CodeDescription() {
  const details = [
    "name: anujkc",
    "role: software engineer",
    "work-experience: working remotely",
    "motivation: learning and building",
    "quote: driven by curiosity",
  ];
  return (
    <>
      <div className="bg-slate-900 text-white rounded-xl border border-cyan-400">
        <div className="flex items-center gap-2 p-3 bg-slate-800">
          <span className="w-3 h-3 rounded-full bg-red-500"></span>
          <span className="w-3 h-3 rounded-full bg-red-500"></span>
          <span className="w-3 h-3 rounded-full bg-red-500"></span>
          <span className="flex items-center gap-2 p-3 bg-slate-800">
            about.jsx
          </span>
        </div>
        <div className="p-4 font-mono">
          {details.map((value, index) => (
            <p key={index}>
              <span>{index + 1}</span>
              <span>{value}</span>
            </p>
          ))}
        </div>
      </div>
    </>
  );
}
export default CodeDescription;
