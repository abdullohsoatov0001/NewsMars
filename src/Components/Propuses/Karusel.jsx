import React, { useState, useEffect } from "react";
import ReactPlayer from "react-player";

const videos = [
  {
    url: "https://youtu.be/FES34Pf_O_Q?si=d172p3v20qk1VgYK",
    title: "Mars Academy – Rasmiy video",
  },
  {
    url: "https://youtu.be/FES34Pf_O_Q?si=d172p3v20qk1VgYK",
    title: "Mars Academy – Frontend loyihasi",
  },
  {
    url: "https://www.youtube.com/watch?v=ysz5S6PUM-U",
    title: "Mars Academy – Motivatsion rolik",
  },
];

export default function YoutubeCarousel() {
  const [current, setCurrent] = useState(0);

  const handleEnded = () => {
    setCurrent((prev) => (prev + 1) % videos.length);
  };

  useEffect(() => {
   
    const timer = setTimeout(() => {
      setCurrent((prev) => (prev + 1) % videos.length);
    }, 1000 * 60 * 3);

    return () => clearTimeout(timer);
  }, [current]);

  return (
    <div className="relative w-full max-w-3xl mx-auto overflow-hidden rounded-2xl shadow-lg">
      {videos.map((video, index) => (
        <div
          key={index}
          className={`transition-opacity duration-700 ${
            index === current ? "opacity-100" : "opacity-0 absolute inset-0"
          }`}
        >
          <ReactPlayer
            url={video.url}
            playing={index === current}
            onEnded={handleEnded}
            width="100%"
            height="400px"
            controls={false}
          />
          <div className="absolute bottom-0 left-0 bg-black/50 text-white w-full p-3 text-center text-lg">
            {video.title}
          </div>
        </div>
      ))}
    </div>
  );
}
