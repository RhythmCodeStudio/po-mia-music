"use client";
// import from react icons
import { FiPlay } from "react-icons/fi";
import { Song } from "@/defintions/definitions";

export default function PlayButton({ song, onPlay }: { song: Song, onPlay: (song: Song) => void }) {
  return (
    <div className="">
      <button
        aria-label={`Play ${song.title}`}
        type="button"
        onClick={() => onPlay(song)}
      >
        <FiPlay 
          className="text-lg xl:text-2xl "
        />
      </button>
    </div>
  );
};