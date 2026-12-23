import React, { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faGithub,
  faInstagram,
  faFacebook,
} from "@fortawesome/free-brands-svg-icons";
import TypeWriter from "./TypeWriter";

import { Opacity, TimerOff } from "lucide-react";

function Description() {
  const socials = [
    { icon: faGithub, label: "GitHub", href: "https://github.com/" },
    { icon: faInstagram, label: "Instagram", href: "https://instagram.com/" },
    { icon: faFacebook, label: "Facebook", href: "https://facebook.com/" },
  ];

  const roles = ["software engineer", "Full-stack Deveploer"];

  const [isEnglish, setIsEnglish] = useState(true);

  useEffect(() => {
    const nameChangingInterval = setInterval(() => {
      setIsEnglish((prev) => !prev);
    }, 3500);

    return () => clearInterval(nameChangingInterval);
  }, []);

  const nameClass = (active) =>
    `col-start-1 row-start-1 transition-all duration-1200 ease-in-out ${
      active
        ? "opacity-100 translate-y-0 blur-0"
        : "opacity-0 translate-y-2 blur-sm"
    }`;
  return (
    <div className="flex flex-col items-start">
      <p className="text-sm font-bold tracking-widest text-red-600 mt--4">
        Persistence & Consistence
      </p>

      <h1 className="text-5xl font-bold tracking-tight">
        Hello, I'm{" "}
        <span className="inline-grid align-baseline text-[#00c2ff] font-serif">
          <span className={nameClass(isEnglish)} aria-hidden={!isEnglish}>
            Anuj KC
          </span>
          <span
            lang="ne"
            className={nameClass(!isEnglish)}
            aria-hidden={isEnglish}
          >
            अनुज के.सी
          </span>
        </span>
      </h1>

      <div className="flex flex-nowrap mt-1">
        <p className="text-lg text-gray-600 leading-relaxed ">
          <TypeWriter words={roles} />
          Working on <span className="font-serif"> REAl-LIFE</span> projects.
        </p>
      </div>

      <div className="flex flex-wrap gap-5 mt-1">
        <a
          href="/about"
          className="px-6 py-3 rounded-lg bg-[#3A7BD5] text-white hover:bg-[#06C8F3] transition"
        >
          About me
        </a>
        <a
          href="/projects"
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
