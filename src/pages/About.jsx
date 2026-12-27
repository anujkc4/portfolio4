import React from "react";
import CodeDescription from "../components/aboutMeTools/CodeDescription";
import Hobbies from "../components/aboutMeTools/Hobbies";

function About() {
  return (
    <>
      <div className="min-h-screen py-8 pl-8 pr-5 md:pl-5 lg:grid-cols-2 lg:pl-15 lg:pr-4 border-2 border-white">
        <h1 className="text-4xl font-bold tracking-tight">
          About Me-<span className="text-[#00c2ff] font-serif">Anuj kc</span>
        </h1>
        <div className="h-1/2 mt-6 flex gap-2">
          <CodeDescription />
          <Hobbies />
        </div>
      </div>
    </>
  );
}

export default About;
