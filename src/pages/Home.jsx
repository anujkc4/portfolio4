import React from "react";
import { useSelector, useDispatch } from "react-redux";
import PhotoDeck from "../components/PhotoDeck";
import { Ratio } from "lucide-react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faGithub,
  faInstagram,
  faFacebook,
} from "@fortawesome/free-brands-svg-icons";

const photos = [
  {
    src: "/images/photo1.png",
    ratio: 3 / 4,
  },
  {
    src: "/images/photo2.png",
    ratio: 3 / 4,
  },
  {
    src: "/images/photo3.png",
    ratio: 3 / 4,
  },
  {
    src: "/images/photo4.png",
    ratio: 3 / 4,
  },
];
function Home() {
  const mode = useSelector((state) => state.theme.mode);
  return (
    <div
      className={`min-h-screen  ${
        mode === "dark" ? "bg-[#080D20] text-white" : "bg-white text-black"
      }`}
    >
      <div className="min-h-screen w-full grid grid-cols-2 px-10">
        <div className="flex flex-col justify-center items-start">
          <div>
            <span>
              <p className="text-sm tracking-widest text-[#3A7BD5] mb-5">
                Persistence & Consistency
              </p>
            </span>
            <span>
              <h1 className="text-5xl font-bold tracking-tight">
                Hi, myself Anuj kc
              </h1>
            </span>
            <span>
              <p className="text-lg mt-5 text-gray-400 max-w-md leading-relaxed">
                Aspring software engineer passionate to about solving tech
                problem
              </p>
            </span>
          </div>
          <div className="flex gap-5 mt-8">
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
        <div className="flex justify-center items-center">
          <PhotoDeck photos={photos} autoplay={5000} className="w-full " />
        </div>
      </div>
    </div>
  );
}

export default Home;
