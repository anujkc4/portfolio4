import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faGithub,
  faInstagram,
  faFacebook,
} from "@fortawesome/free-brands-svg-icons";

function Description() {
  return (
    <div className="flex flex-col justify-center items-start pr-1000">
      <p className="text-sm tracking-widest text-red-500 mb-6">
        Persistence & Consistency
      </p>

      <h1 className="text-5xl font-bold tracking-tight">Hi, myself Anuj kc</h1>

      <p className="text-lg mt-5 text-gray-400 max-w-md leading-relaxed">
        Aspring software engineer passionate to about solving tech problem
      </p>

      <div className="flex gap-5 mt-9">
        <button className="px-6 py-3 rounded-lg bg-[#3A7BD5] text-white hover:bg-[#06C8F3] transition">
          About me
        </button>
        <button className="px-6 py-3 rounded-lg border border-[#3A7BD5] hover:bg-[#3A7BD5] transition">
          Projects
        </button>
      </div>
      <div className="flex gap-7 mt-9 text-xl">
        <FontAwesomeIcon
          icon={faGithub}
          className="cursor-pointer hover:text-[#00D2FF] transition-colors"
        />
        <FontAwesomeIcon
          icon={faInstagram}
          className="cursor-pointer hover:text-[#00D2FF] transition-colors"
        />
        <FontAwesomeIcon
          icon={faFacebook}
          className="cursor-pointer hover:text-[#00D2FF] transition-colors"
        />
      </div>
    </div>
  );
}

export default Description;
