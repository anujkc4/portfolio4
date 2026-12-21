import React from "react";
import { useSelector, useDispatch } from "react-redux";
import Description from "../components/Description";
import PhotoDeck from "../components/PhotoDeck";
import { Ratio } from "lucide-react";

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
      <div className="grid min-h-screen w-full grid-cols-1 items-center gap-10 py-10 pl-10 pr-6 md:pl-16 lg:grid-cols-2 lg:pl-24 lg:pr-10">
        <div>
          <Description />
        </div>
        <div className="flex justify-center items-center">
          <PhotoDeck photos={photos} autoplay={5000} className="w-full" />
        </div>
      </div>
    </div>
  );
}

export default Home;
