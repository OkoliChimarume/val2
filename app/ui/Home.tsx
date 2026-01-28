"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { LoadingScreen } from "../components/LoadingScreen";
import { FloatingHearts } from "../components/FloatingHearts";

const NO_TEXTS = [
  { text: "No", image: "/image1.jpeg" },
  { text: "Are you sure?", image: "/image2.jpeg" },
  { text: "Like… REALLY sure?", image: "/image3.gif" },
  { text: "Do you have your glasses on? 🤓", image: "/image4.gif" },
  { text: "The YES button is the other one.", image: "/image5.gif" },
  { text: "Oops! Wrong choice. Try again.", image: "/image6.gif" },
  { text: "You're breaking my heart 💔", image: "/image7.jpeg" },
  { text: "Maybe your finger slipped?", image: "/image9.jpeg" },
  { text: "Be honest… you meant YES.", image: "/image10.jpeg" },
  { text: "This is getting suspicious.", image: "/image11.jpeg" },
  { text: "Plot twist: NO is disabled (in my heart).", image: "/image13.gif" },
  { text: "Final answer?", image: "/image12.jpeg" },
  { text: "Last chance… pretty please? 🥺", image: "/image14.jpeg" },
];

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [noClicks, setNoClicks] = useState(0);
  const [accepted, setAccepted] = useState(false);
  const [imageKey, setImageKey] = useState(0);
  const [noPosition, setNoPosition] = useState<{ top: string | number; left: string | number; position: "static" | "fixed" }>({
    top: "auto",
    left: "auto",
    position: "static",
  });

  const yesScale = useMemo(() => {
    const s = Math.pow(1.15, noClicks);
    return clamp(s, 1, 6);
  }, [noClicks]);

  const noScale = useMemo(() => {
    // Shrink by 10% per click, minimum 0.3 (30% of original size)
    const s = Math.pow(0.90, noClicks);
    return clamp(s, 0.3, 1);
  }, [noClicks]);

  // Get the current no text and image based on noClicks
  const noItem = NO_TEXTS[Math.min(noClicks, NO_TEXTS.length - 1)];
  const currentImage = noItem.image;
  const noLabel = noItem.text;

  // Collect all images to preload (including yes-image.gif)
  const allImagesToPreload = useMemo(() => {
    const images = NO_TEXTS.map((item) => item.image);
    images.push("/yes-image.gif"); // Add the success image
    return images;
  }, []);

  function handleNoClick() {
    setNoClicks((c) => c + 1);
    setImageKey((k) => k + 1); // Trigger re-animation

    // Move to random position
    const randomTop = Math.floor(Math.random() * 80) + 10; // 10% to 90%
    const randomLeft = Math.floor(Math.random() * 80) + 10; // 10% to 90%

    setNoPosition({
      top: `${randomTop}%`,
      left: `${randomLeft}%`,
      position: "fixed",
    });
  }

  function postAboutit() {
    const url = new URL("https://twitter.com/intent/tweet");
    url.searchParams.set(
      "text",
      "I just said YES to being someone's Valentine! 💖 #ValentinesDay"
    );
    window.open(url.toString(), "_blank", "noopener,noreferrer");
  }

  return (
    <>
      {loading && <LoadingScreen onComplete={() => setLoading(false)} />}
      
      <div className="bg-[#0a0a0a] relative min-h-screen overflow-hidden flex flex-col items-center justify-center">
        {/* <FloatingHearts seed={11} /> */}

        <main className="relative flex flex-col items-center justify-center w-full max-w-4xl px-4 text-center">
          {!accepted ? (
            <>
              {/* Proposal State */}
              <div className="mb-8">
                <div className="relative mx-auto aspect-square w-64 sm:w-80 rounded-2xl overflow-hidden shadow-2xl">
                  <Image
                    key={imageKey}
                    src={currentImage}
                    alt="Valentine's proposal"
                    fill
                    className="object-cover transition-opacity duration-300"
                    priority={imageKey === 0}
                    sizes="(max-width: 768px) 100vw, 320px"
                  />
                </div>
              </div>

              <h1 className="text-4xl md:text-6xl font-black text-pink-600 drop-shadow-sm tracking-tight mb-6">
                 Will you be my valentine?
              </h1>
              
              <div className="flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-8 mt-4">
                <button
                  type="button"
                  onClick={() => setAccepted(true)}
                  className="z-10 rounded-full bg-pink-600 px-10 py-4 text-xl font-bold text-white shadow-xl hover:bg-pink-500 hover:scale-110 transition-transform duration-200"
                  style={{
                    transform: `scale(${yesScale})`,
                  }}
                  aria-label="Yes"
                >
                  YES 💖
                </button>

                <button
                  type="button"
                  onClick={handleNoClick}
                  className="z-10 rounded-full bg-white px-8 py-4 text-xl font-bold text-gray-800 shadow-md ring-1 ring-gray-200 hover:bg-gray-50 transition-all duration-200"
                  style={{
                    transform: `scale(${noScale})`,
                    position: noPosition.position,
                    top: noPosition.top,
                    left: noPosition.left,
                  }}
                  aria-label="No"
                  disabled={noScale <= 0.3}
                >
                  {noLabel}
                </button>
              </div>
            </>
          ) : (
            <>
              {/* Success State */}
              <div className="animate-in fade-in zoom-in duration-500 flex flex-col items-center">
                 <div className="relative w-64 h-64 sm:w-80 sm:h-80 mb-8">
                  <Image
                    src="/yes-image.gif"
                    alt="Celebration"
                    fill
                    className="object-contain drop-shadow-2xl"
                    unoptimized
                  />
                </div>
                
                <h2 className="text-4xl md:text-5xl font-black text-pink-600 mb-6 tracking-tight">
                  YAY!!! It’s a date 💞
                </h2>
                
                <div className="flex gap-4">
                  <button
                    type="button"
                    className="rounded-full bg-pink-600 px-8 py-3 text-lg font-bold text-white shadow-lg hover:bg-pink-500 transition-transform hover:scale-105"
                    onClick={postAboutit}
                  >
                    Post about it! 🎉
                  </button>
                  <button
                    className="rounded-full bg-white px-8 py-3 text-lg font-bold text-gray-800 shadow-md ring-1 ring-gray-200 hover:bg-gray-50 transition-transform hover:scale-105"
                    onClick={(e) => {
                       e.preventDefault();
                       setNoClicks(0);
                       setAccepted(false);
                       setNoPosition({ top: "auto", left: "auto", position: "static" });
                    }}
                  >
                    Reset
                  </button>
                </div>
              </div>
              <FloatingHearts seed={99} count={20} />
            </>
          )}
        </main>
      </div>
    </>
  );
}
