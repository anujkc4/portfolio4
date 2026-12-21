import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faGithub,
  faInstagram,
  faFacebook,
} from "@fortawesome/free-brands-svg-icons";

// Put your real profile links here
const socials = [
  { icon: faGithub, label: "GitHub", href: "https://github.com/" },
  { icon: faInstagram, label: "Instagram", href: "https://instagram.com/" },
  { icon: faFacebook, label: "Facebook", href: "https://facebook.com/" },
];

function Description() {
  return (
    <div className="flex flex-col items-start">
      <p className="text-sm tracking-widest text-red-500 mb-6">
        Persistence & Consistency
      </p>

      <h1 className="text-5xl font-bold tracking-tight">Hi, I'm Anuj KC</h1>

      <p className="text-lg mt-5 text-gray-400 max-w-md leading-relaxed">
        Aspiring software engineer passionate about solving tech problems
      </p>

      <div className="flex flex-wrap gap-5 mt-9">
        <a
          href="#about"
          className="px-6 py-3 rounded-lg bg-[#3A7BD5] text-white hover:bg-[#06C8F3] transition"
        >
          About me
        </a>
        <a
          href="#projects"
          className="px-6 py-3 rounded-lg border border-[#3A7BD5] hover:bg-[#3A7BD5] hover:text-white transition"
        >
          Projects
        </a>
      </div>

      <div className="flex gap-7 mt-9 text-xl">
        {socials.map(({ icon, label, href }) => (
          <a
            key={label}
            href={href}
            aria-label={label}
            target="_blank"
            rel="noreferrer"
            className="hover:text-[#00D2FF] transition-colors"
          >
            <FontAwesomeIcon icon={icon} />
          </a>
        ))}
      </div>
    </div>
  );
}

export default Description;
