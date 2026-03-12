"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, useMotionValueEvent, motion } from "framer-motion";

const FRAME_COUNT = 127; // 128 images total (0 to 127)

export default function ScrollyCanvas() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;
  return <ScrollyCanvasInner />;
}

function ScrollyCanvasInner() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [imagesLoaded, setImagesLoaded] = useState(false);

  // Framer Motion scroll progress (0 to 1) relative to container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // 1. Preload Images
  useEffect(() => {
    let loadedCount = 0;
    const preloadArray: HTMLImageElement[] = [];

    for (let i = 0; i <= FRAME_COUNT; i++) {
      const img = new Image();
      img.src = `/sequence/${i}.gif`;
      img.onload = () => {
        loadedCount++;
        if (loadedCount === FRAME_COUNT + 1) {
          setImages(preloadArray);
          setImagesLoaded(true);
        }
      };
      preloadArray.push(img);
    }
  }, []);

  // 2. Draw first frame when images load
  useEffect(() => {
    if (imagesLoaded && images.length > 0 && canvasRef.current) {
      renderFrame(0);
    }
  }, [imagesLoaded, images]);

  // 3. Render frame logic (handles aspect ratio to cover)
  const renderFrame = (index: number) => {
    const canvas = canvasRef.current;
    if (!canvas || !images[index]) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = images[index];

    // Responsive Canvas
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    // Object-fit: cover logic
    const scale = Math.max(canvas.width / img.width, canvas.height / img.height);
    const x = (canvas.width / 2) - (img.width / 2) * scale;
    const y = (canvas.height / 2) - (img.height / 2) * scale;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, x, y, img.width * scale, img.height * scale);
  };

  // 4. Listen to scroll progress and trigger renders
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (!imagesLoaded) return;
    // Map progress to frame index
    let frameIndex = Math.floor(latest * FRAME_COUNT);
    // Clamp
    if (frameIndex > FRAME_COUNT) frameIndex = FRAME_COUNT;
    if (frameIndex < 0) frameIndex = 0;

    // Use requestAnimationFrame for smoother performance
    requestAnimationFrame(() => renderFrame(frameIndex));
  });

  return (
    <div ref={containerRef} className="absolute inset-0 z-0 h-full">
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#121212]">
        <canvas
          ref={canvasRef}
          className={`h-full w-full object-cover transition-opacity duration-1000 ${imagesLoaded ? "opacity-100" : "opacity-0"}`}
        />
        {/* Adds a slight dark overlay to make text pop more */}
        <div className="absolute inset-0 bg-black/20 pointer-events-none" />

        {/* Loading Overlay */}
        {!imagesLoaded && (
          <div className="absolute inset-0 flex items-center justify-center bg-[#121212] z-50">
            <div className="text-white/50 animate-pulse text-sm uppercase tracking-widest">
              Loading Cinematic Experience...
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
