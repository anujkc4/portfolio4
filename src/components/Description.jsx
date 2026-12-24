import React, { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import AboutButton from "./AboutButton";
import {
  faGithub,
  faInstagram,
  faFacebook,
} from "@fortawesome/free-brands-svg-icons";
import { ArrowRight } from "lucide-react";
import TypeWriter from "./TypeWriter";
import { Link } from "react-router-dom";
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

      <div className="flex flex-wrap gap-4 mt-2">
        <AboutButton />
        <Link
          to="/projects"
          className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-linear-to-r from-[#00d2ff] to-[#3a7bd5] px-7 py-3 font-semibold text-slate-950 shadow-[0_0_20px_rgba(0,210,255,0.35)] transition duration-300 hover:shadow-[0_0_35px_rgba(0,210,255,0.7)] active:scale-95"
        >
          <span className="absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-white/40 transition-all duration-700 group-hover:left-[130%]" />
          <span className="relative">Projects</span>
          <ArrowRight className="relative size-5 transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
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
