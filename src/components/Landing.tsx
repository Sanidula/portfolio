"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const Landing = () => {
  const container = useRef<HTMLDivElement>(null);
  const { contextSafe } = useGSAP({ scope: container });

  const onClickName = contextSafe((event: React.MouseEvent<HTMLDivElement>) => {
    gsap.to(event.currentTarget, {
      scale: 1.05,
      color: "#be185d",
      duration: 0.5,
      yoyo: true,
      repeat: -1,
    });
  });

  const onClickDescription = contextSafe(
    (event: React.MouseEvent<HTMLDivElement>) => {
      gsap.to(event.currentTarget, {
        x: 10,
        duration: 0.2,
        yoyo: true,
        repeat: -1,
      });
    }
  );

  const onClickArrow = contextSafe((event: React.MouseEvent<SVGSVGElement>) => {
    gsap.to(event.currentTarget, {
      rotation: 360,
      scale: 1.3,
      duration: 1,
    });
  });

  return (
    <div
      ref={container}
      className="flex flex-col items-center justify-center min-h-screen px-4 max-w-sm sm:max-w-sm mx-auto md:flex-row md:max-w-[80%]"
    >
      <div
        onClick={onClickName}
        className="text-5xl sm:text-5xl md:text-7xl text-pink-950 w-full md:w-1/2 text-center md:text-right mb-8 pb-8 md:mr-10 md:pr-10 md:leading-25 border-b-2 md:border-r-2 md:border-b-0 border-pink-900 cursor-pointer select-none"
      >
        <div>Hi, {"I'm"}</div>Sanidula Liyanage
      </div>
      <div
        onClick={onClickDescription}
        className="text-xl sm:text-xl md:text-2xl text-pink-800 w-full md:w-1/2 text-center md:text-left cursor-pointer select-none"
      >
I am a passionate and creative individual with a strong interest in technology and design. My focus is on building innovative solutions that combine functionality with simplicity. I enjoy learning new skills, solving challenges, and presenting my work through engaging projects that reflect growth and dedication.
      </div>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="fixed bottom-8 size-14 sm:size-14 md:size-20 animate-bounce text-pink-950 cursor-pointer"
        onClick={onClickArrow}
      >
        <path d="M12 2C17.52 2 22 6.48 22 12C22 17.52 17.52 22 12 22C6.48 22 2 17.52 2 12C2 6.48 6.48 2 12 2ZM13 12V8H11V12H8L12 16L16 12H13Z"></path>
      </svg>
    </div>
  );
};

export default Landing;
