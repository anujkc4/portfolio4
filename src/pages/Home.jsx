import React from "react";
import { useSelector, useDispatch } from "react-redux";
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
      className={`${
        mode === "dark" ? "bg-[#080D20] text-white" : "bg-white text-black"
      }`}
    >
      <div className="w-full mt-4 flex justify-center">
        <PhotoDeck photos={photos} autoplay={5000} className="w-full mt-9" />
      </div>
    </div>
  );
}

export default Home;
